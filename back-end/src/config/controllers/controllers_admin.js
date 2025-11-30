const AdministradorService = require("../services/services_admin");

class AdministradorController {
  // Criar novo administrador
  static async criar(req, res) {
    try {
      const novoAdmin = await AdministradorService.criarAdministrador(req.body);
      console.log(novoAdmin)
      res.status(201).json({mensagem: "Administrador criado com sucesso!",
        administrador: novoAdmin
      });
      
    } catch (error) {
      res.status(500).json({ erro: error.message });
      
    } 
  }

  // Login de administrador + geração de token
  static async login(req, res) {
    try {
      const { email, senha } = req.body;

      //  Chama o service, que agora já retorna { mensagem, token, administrador }
      const resultado = await AdministradorService.login(email, senha);

      res.status(200).json({
        sucesso: true,
        mensagem: resultado.mensagem,
        token: resultado.token,
        administrador: resultado.administrador
      });
    } catch (error) {
      res.status(401).json({ erro: error.message });
    }
  }

  // Listar todos administradores
  static async listar(req, res) {
    try {
      const admins = await AdministradorService.listarAdministradores();
      res.status(200).json(admins);
    } catch (error) {
      res.status(500).json({ erro: error.message });
    }
  }

  // Buscar administrador por ID
  static async buscarPorId(req, res) {
    try {
      const admin = await AdministradorService.buscarPorId(req.params.id);
      res.status(200).json(admin);
    } catch (error) {
      res.status(404).json({ erro: error.message });
    }
  }

  // Atualizar administrador
  static async atualizar(req, res) {
    try {
      const admin = await AdministradorService.atualizarAdministrador(req.params.id, req.body);
      res.status(200).json({
        mensagem: "Administrador atualizado com sucesso!",
        administrador: admin
      });
    } catch (error) {
      res.status(400).json({ erro: error.message });
    }
  }

  // Excluir administrador
  static async excluir(req, res) {
    try {
      await AdministradorService.excluirAdministrador(req.params.id);
      res.status(200).json({ mensagem: "Administrador excluído com sucesso!" });
    } catch (error) {
      res.status(400).json({ erro: error.message });
    }
  }
}

module.exports = AdministradorController