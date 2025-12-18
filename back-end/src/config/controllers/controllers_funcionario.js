const FuncionarioService = require("../services/services_funcionario");

class FuncionarioController {
  
  // Criar funcionário
  static async criar(req, res) {
    try {
      const novoFuncionario = await FuncionarioService.criarFuncionario(req.body);
      res.status(201).json({
        sucesso: true,
        mensagem: "Funcionário criado com sucesso!",
        dados: novoFuncionario,
      });
    } catch (error) {
      res.status(400).json({
        sucesso: false,
        erro: error.message,
      });
    }
  }

  // Login com JWT
  static async login(req, res) {
    try {
      const { email, senha } = req.body;

      if (!email || !senha) {
        return res.status(400).json({ erro: "Email e senha são obrigatórios!" });
      }

      const resultado = await FuncionarioService.login(email, senha);

      res.status(200).json({
        sucesso: true,
        mensagem: "Login realizado com sucesso!",
        token: resultado.token,
        funcionario: resultado.funcionario,
      });
    } catch (error) {
      res.status(401).json({
        sucesso: false,
        erro: error.message,
      });
    }
  }

  // Listar todos
  static async listar(req, res) {
    try {
      const funcionarios = await FuncionarioService.listarFuncionarios();
      res.status(200).json({
        sucesso: true,
        total: funcionarios.length,
        dados: funcionarios,
      });
    } catch (error) {
      res.status(500).json({
        sucesso: false,
        erro: error.message,
      });
    }
  }


  
  
  static async listarPorCategoria(req, res) {
    try {
      const { categoriaId } = req.params;
  
      const funcionarios =
        await FuncionarioService.listarPorCategoria(categoriaId);
  
      return res.status(200).json(funcionarios);
  
    } catch (error) {
      console.error("ERRO CONTROLLER:", error.message);
      return res.status(500).json({
        message: error.message 
      });
    }
  }
  //  Buscar por ID
  static async buscarPorId(req, res) {
    try {
      const funcionario = await FuncionarioService.buscarPorId(req.params.id);
      res.status(200).json({
        sucesso: true,
        dados: funcionario,
      });
    } catch (error) {
      res.status(404).json({
        sucesso: false,
        erro: error.message,
      });
    }
  }

  //  Atualizar
  static async atualizar(req, res) {
    try {
      const funcionario = await FuncionarioService.atualizarFuncionario(req.params.id, req.body);
      res.status(200).json({
        sucesso: true,
        mensagem: "Funcionário atualizado com sucesso!",
        dados: funcionario,
      });
    } catch (error) {
      res.status(400).json({
        sucesso: false,
        erro: error.message,
      });
    }
  }

  // Deletar
  static async deletar(req, res) {
    try {
      await FuncionarioService.deletarFuncionario(req.params.id);
      res.status(200).json({
        sucesso: true,
        mensagem: "Funcionário deletado com sucesso!",
      });
    } catch (error) {
      res.status(404).json({
        sucesso: false,
        erro: error.message,
      });
    }
  }

  // Contar

  static async contar(req, res) {
    try {
      const total = await FuncionarioService.contarFuncionarios();
      res.status(200).json({ count: total });

    } catch (error) {
      res.status(500).json({ erro: error.message });
    }
  }

}

module.exports = FuncionarioController;