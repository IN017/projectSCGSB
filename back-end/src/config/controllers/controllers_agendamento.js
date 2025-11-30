const AgendamentoService = require("../services/services_agendamento");

class AgendamentoController {

  static async criar(req, res) {
    console.log("REQ BODY:", req.body); // para debugar
    try {
      const agendamento = await AgendamentoService.criarAgendamento(req.body);
      console.log("Agendamento criado:", agendamento);
      res.status(201).json({ mensagem: "Agendamento criado com sucesso!", agendamento });
    } catch (err) {
      console.error("Erro criar agendamento:", err.message);
      res.status(400).json({ erro: err.message });
    }
  }

  static async listar(req, res) {
    try {
      const agendamentos = await AgendamentoService.listarAgendamentos();
      res.status(200).json(agendamentos);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  static async buscar(req, res) {
    try {
      const agendamento = await AgendamentoService.buscarPorId(req.params.id);
      res.status(200).json(agendamento);
    } catch (err) {
      res.status(404).json({ erro: err.message });
    }
  }

  static async atualizar(req, res) {
    try {
      const agendamento = await AgendamentoService.atualizarAgendamento(req.params.id, req.body);
      res.status(200).json({ mensagem: "Agendamento atualizado com sucesso!", agendamento });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  static async deletar(req, res) {
    try {
      await AgendamentoService.deletarAgendamento(req.params.id);
      res.status(200).json({ mensagem: "Agendamento deletado com sucesso!" });
    } catch (err) {
      res.status(404).json({ erro: err.message });
    }
  }

  static async contar(req, res) {
    try {
      const total = await AgendamentoService.contarAgendamento();
      res.status(200).json({ count: total });
    } catch (error) {
      res.status(500).json({ erro: error.message });
    }
  }
}

module.exports = AgendamentoController;