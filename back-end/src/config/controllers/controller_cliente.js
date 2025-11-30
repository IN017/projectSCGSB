// controllers/controller_cliente.js

const ClienteService = require("../services/services_cliente");

class ClienteController {

  // ========================
  // ===   CRIAR CLIENTE  ===
  // ========================
  static async criar(req, res) {
    try {
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ erro: "O corpo da requisição está vazio." });
      }

      const novo = await ClienteService.criarCliente(req.body);

      res.status(201).json({
        mensagem: "Cliente registrado com sucesso!",
        cliente: {
          id: novo.id,
          nome: novo.nome,
          sobrenome: novo.sobrenome,
          email: novo.email,
        }
      });

    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }


  // ========================
  // ===      LOGIN       ===
  // ========================
  static async login(req, res) {
    try {
      const { email, senha } = req.body;

      if (!email || !senha) {
        return res.status(400).json({ erro: "Email e senha são obrigatórios." });
      }

      const { cliente, token } = await ClienteService.login(email, senha);

      res.status(200).json({
        mensagem: "Login realizado com sucesso!",
        cliente: {
          id: cliente.id,
          nome: cliente.nome,
          sobrenome: cliente.sobrenome,
          email: cliente.email,
          role: cliente.role,
        },
        token,
      });

    } catch (err) {
      res.status(401).json({ erro: err.message });
    }
  }


  // ========================
  // ===     LISTAR       ===
  // ========================
  static async listar(req, res) {
    try {
      const clientes = await ClienteService.listarClientes();
      res.status(200).json(clientes);
    } catch (err) {
      res.status(500).json({ erro: err.message });
    }
  }


  // ========================
  // ===   BUSCAR POR ID  ===
  // ========================
  static async buscarPorId(req, res) {
    try {
      const cliente = await ClienteService.buscarClientePorId(req.params.id);
      res.status(200).json(cliente);
    } catch (err) {
      res.status(404).json({ erro: err.message });
    }
  }


  // ========================
  // ===     ATUALIZAR    ===
  // ========================
  static async atualizar(req, res) {
    try {
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ erro: "Nada para atualizar." });
      }

      const cliente = await ClienteService.atualizarCliente(req.params.id, req.body);
      
      res.status(200).json({
        mensagem: "Cliente atualizado com sucesso!",
        cliente: {
          id: cliente.id,
          nome: cliente.nome,
          sobrenome: cliente.sobrenome,
          email: cliente.email
        }
      });

    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }


  // ========================
  // ===      APAGAR      ===
  // ========================
  static async apagar(req, res) {
    try {
      const resp = await ClienteService.apagarCliente(req.params.id);
      res.status(200).json(resp);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }


  // ========================
  // ===      CONTAR      ===
  // ========================
  static async contar(req, res) {
    try {
      const total = await ClienteService.contarClientes();
      res.status(200).json({ total });
    } catch (err) {
      res.status(500).json({ erro: err.message });
    }
  }
}

module.exports = ClienteController;