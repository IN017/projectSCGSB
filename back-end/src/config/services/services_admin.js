const Administrador = require("../models/models_adm");
const { hashSenha, compararSenha } = require("../helpers_bcrypt/encrypt");
const { gerarToken } = require("../helpers_bcrypt/jwt");

class AdministradorService {
  /**
   * Cria um novo Admin com senha criptografada
   */
  static async criarAdministrador(dados) {
    try {
      const { nome, sobrenome, nivel_acesso, email, senha } = dados;

      if (!nome || !sobrenome || !nivel_acesso || !email || !senha) {
        throw new Error("Todos os campos obrigatórios devem ser preenchidos.");
      }

      const existente = await Administrador.findOne({ where: { email } });
      if (existente) throw new Error("Já existe um admin com este e-mail.");

      const senhaHash = await hashSenha(senha);

      const novoAdmin = await Administrador.create({
        nome,
        sobrenome,
        nivel_acesso,
        email,
        senha: senhaHash,
      });

      return novoAdmin;
    } catch (error) {
      console.error("Erro ao criar admin:", error.message);
      throw new Error(error.message || "Erro interno ao criar admin.");
    }
  }

  // Login e geração do token JWT
  static async login(email, senhaDigitada) {
    console.log(email, senhaDigitada)
    const admin = await Administrador.findOne({ where: { email } });
    if (!admin) throw new Error("Administrador não encontrado");

    const senhaValida = await compararSenha(senhaDigitada, admin.senha);
    if (!senhaValida) throw new Error("Senha incorreta");

    //  Gera o token JWT com informações seguras (não incluir senha)
    const token = gerarToken({
      id: admin.id,
      nome: admin.nome,
      email: admin.email,
      cargo: "administrador"
    });

    return { 
      mensagem: "Login realizado com sucesso!",
      token,
      administrador: {
        id: admin.id,
        nome: admin.nome,
        sobrenome: admin.sobrenome,
        email: admin.email,
        nivel_acesso: admin.nivel_acesso
      }
    };
  }

  // Listar todos
  static async listarAdministradores() { 
    return await Administrador.findAll(); 
  }

  // Buscar por ID
  static async buscarPorId(id) {
    const admin = await Administrador.findByPk(id);
    if (!admin) throw new Error("Administrador não encontrado");
    return admin;
  }

  // Atualizar
  static async atualizarAdministrador(id, dados) {
    const admin = await Administrador.findByPk(id);
    if (!admin) throw new Error("Administrador não encontrado");

    if (dados.senha) {
      dados.senha = await hashSenha(dados.senha);
    }

    await admin.update(dados);
    return admin;
  }

  // Excluir
  static async excluirAdministrador(id) {
    const admin = await Administrador.findByPk(id);
    if (!admin) throw new Error("Administrador não encontrado");

    await admin.destroy();
    return true;
  }
}

module.exports = AdministradorService;