const ServicoService = require("../services/services_servico");

class ServicoController {

  static async criar(req, res) {
    try {
      const administradorId = req.usuario.id;
      const servico = await ServicoService.criarServico({ ...req.body, administradorId});
      res.status(201).json({ mensagem: "Serviço criado com sucesso!", servico });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  static async listar(req, res) {
    try {
      const servicos = await ServicoService.listarServicos();
      res.status(200).json(servicos);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  static async buscar(req, res) {
    try {
      const servico = await ServicoService.buscarPorId(req.params.id);
      res.status(200).json(servico);
    } catch (err) {
      res.status(404).json({ erro: err.message });
    }
  }

  static async atualizar(req, res) {
    try {
      const servico = await ServicoService.atualizarServico(req.params.id, req.body);
      res.status(200).json({ mensagem: "Serviço atualizado com sucesso!", servico });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  static async deletar(req, res) {
    try {
      await ServicoService.deletarServico(req.params.id);
      res.status(200).json({ mensagem: "Serviço deletado com sucesso!" });
    } catch (err) {
      res.status(404).json({ erro: err.message });
    }
  }

  static async contar(req, res) {
    try {
      const total = await ServicoService.contarServicos();
      res.status(200).json({ count: total });
    } catch (error) {
      res.status(500).json({ erro: error.message });
    }
  }

}

module.exports = ServicoController;