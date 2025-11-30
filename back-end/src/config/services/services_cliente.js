// services/services_cliente.js
const Cliente = require("../models/models_cliente");
const Telefone = require("../models/models_telefone");
const { hashSenha, compararSenha } = require("../helpers_bcrypt/encrypt");
const { gerarToken } = require("../helpers_bcrypt/jwt");
const { Op } = require("sequelize");

class ClienteService {

  // ========================
  // ===   CRIAR CLIENTE  ===
  // ========================
  static async criarCliente(dados) {
    try {
      const { nome, sobrenome, email, senha, telefone } = dados;

      if (!nome || !sobrenome || !email || !senha) {
        throw new Error("Preencha todos os campos obrigatórios.");
      }

      const emailFormatado = email.trim().toLowerCase();

      // Verificar email duplicado
      const emailExistente = await Cliente.findOne({ where: { email: emailFormatado } });
      if (emailExistente) throw new Error("Já existe um cliente com este e-mail.");

      // Verificar telefone duplicado
      if (telefone) {
        const telefoneExistente = await Telefone.findOne({
          where: { numero_telefone: telefone }
        });
        if (telefoneExistente) throw new Error("Este telefone já está cadastrado.");
      }

      const senhaHash = await hashSenha(senha);

      const novoCliente = await Cliente.create({
        nome: nome.trim(),
        sobrenome: sobrenome.trim(),
        email: emailFormatado,
        senha: senhaHash,
        role: "cliente",
      });

      if (telefone) {
        await Telefone.create({
          numero_telefone: telefone,
          tipo_telefone: "pessoal",
          pertence: "cliente",
          id_dono: novoCliente.id,
        });
      }

      return novoCliente;

    } catch (error) {
      console.error("Erro ao criar cliente:", error.message);
      throw new Error(error.message);
    }
  }

  // ========================
  // ===      LOGIN       ===
  // ========================
  static async login(email, senhaDigitada) {
    if (!email || !senhaDigitada) {
      throw new Error("Email e senha são obrigatórios.");
    }

    const emailFormatado = email.trim().toLowerCase();

    const cliente = await Cliente.findOne({ where: { email: emailFormatado } });
    if (!cliente) throw new Error("Cliente não encontrado.");

    const senhaValida = await compararSenha(senhaDigitada, cliente.senha);
    if (!senhaValida) throw new Error("Senha incorreta.");

    const token = gerarToken({
      id: cliente.id,
      role: cliente.role,
      email: cliente.email,
      nome: cliente.nome,
    });

    return { cliente, token };
  }

  // ========================
  // === LISTAR CLIENTES ===
  // ========================
  static async listarClientes() {
    const clientes = await Cliente.findAll({
      attributes: ["id", "nome", "sobrenome", "email"],
      include: [
        {
          model: Telefone,
          as: "telefones",
          attributes: ["numero_telefone"],
          required: false,
          where: { pertence: "cliente" }
        }
      ],
      order: [["id", "ASC"]]
    });

    return clientes.map(c => ({
      id: c.id,
      nome: c.nome,
      sobrenome: c.sobrenome,
      email: c.email,
      telefone: c.telefones?.[0]?.numero_telefone || "—"
    }));
  }

  // ========================
  // === BUSCAR POR ID    ===
  // ========================
  static async buscarClientePorId(id) {
    const cliente = await Cliente.findByPk(id);
    if (!cliente) throw new Error("Cliente não encontrado.");
    return cliente;
  }

  // ========================
  // ===   ATUALIZAR      ===
  // ========================
  static async atualizarCliente(id, dados) {
    const cliente = await Cliente.findByPk(id);
    if (!cliente) throw new Error("Cliente não encontrado.");

    const { nome, sobrenome, email, senha, telefone } = dados;

    if (email && email !== cliente.email) {
      const emailExistente = await Cliente.findOne({ where: { email } });
      if (emailExistente) throw new Error("Já existe um cliente com este e-mail.");
      cliente.email = email.trim().toLowerCase();
    }

    if (nome) cliente.nome = nome.trim();
    if (sobrenome) cliente.sobrenome = sobrenome.trim();
    if (senha) cliente.senha = await hashSenha(senha);

    await cliente.save();

    // Atualizar ou criar telefone
    if (telefone) {
      const telefoneExistente = await Telefone.findOne({
        where: { numero_telefone: telefone, id_dono: { [Op.ne]: id } }
      });
      if (telefoneExistente) throw new Error("Este telefone já está em uso.");

      let tel = await Telefone.findOne({
        where: { pertence: "cliente", id_dono: id }
      });

      if (tel) {
        tel.numero_telefone = telefone;
        await tel.save();
      } else {
        await Telefone.create({
          numero_telefone: telefone,
          tipo_telefone: "pessoal",
          pertence: "cliente",
          id_dono: id
        });
      }
    }

    return cliente;
  }

  // ========================
  // ===    APAGAR        ===
  // ========================
  static async apagarCliente(id) {
    try {
      const cliente = await Cliente.findByPk(id);
      if (!cliente) throw new Error("Cliente não encontrado.");

      await Telefone.destroy({ where: { id_dono: id } });
      await cliente.destroy();

      return { mensagem: "Cliente removido com sucesso." };

    } catch (error) {
      throw new Error("Erro ao apagar cliente: " + error.message);
    }
  }

  // ========================
  // === CONTAR CLIENTES ===
  // ========================
  static async contarClientes() {
    return await Cliente.count();
  }
}

module.exports = ClienteService;