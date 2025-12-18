const AgendamentoService = require("../services/services_agendamento");

class AgendamentoController {
  
// CRIAR AGENDAMENTO
  static async criar(req, res) {
    try {
      const agendamento = await AgendamentoService.criarAgendamento(req.body);
      res.status(201).json({ mensagem: "Agendamento criado com sucesso!", agendamento });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  // LISTAR TODOS

  static async listar(req, res) {
    try {
      const agendamentos = await AgendamentoService.listarAgendamentos();
      res.status(200).json(agendamentos);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }


  static async verificarHorario(req, res) {
    try {
      const { funcionarioId, data_hora } = req.query;
  
      if (!funcionarioId || !data_hora) {
        return res.status(400).json({ erro: "Parâmetros obrigatórios: funcionarioId e data_hora" });
      }
  
      const ocupado = await AgendamentoService.verificarHorarioOcupado(funcionarioId, data_hora);
      res.status(200).json({ ocupado });
    } catch (err) {
      console.error("Erro verificarHorario:", err);
      res.status(500).json({ erro: err.message });
    }
  }



  static async listarAgendamentoPorIdCliente(req, res) {
    try { 
  
      if (!req.usuario) {
        return res.status(401).json({ erro: "Usuário não autenticado" });
      }
  
      const clienteId = req.usuario.id;
  
      const agendamentos =
        await AgendamentoService.listarAgendamentosPorcliente(clienteId);
  
      res.status(200).json(agendamentos);
    } catch (err) {
      console.error("Erro listarAgendamentoPorIdCliente:", err);
      res.status(400).json({ erro: err.message });
    }
  }

// BUSCAR POR ID

  static async buscar(req, res) {
    try {
      const agendamento = await AgendamentoService.buscarPorId(req.params.id);
      
      res.status(200).json(agendamento);
    } catch (err) {
      res.status(404).json({ erro: err.message });
    }
  }

  // ACTUALIZAR

  static async atualizar(req, res) {
    try {
      const agendamento = await AgendamentoService.atualizarAgendamento(req.params.id, req.body);
      res.status(200).json({ mensagem: "Agendamento atualizado com sucesso!", agendamento });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  // APAGAR

  static async deletar(req, res) {
    try {
      await AgendamentoService.deletarAgendamento(req.params.id);
      res.status(200).json({ mensagem: "Agendamento deletado com sucesso!" });
    } catch (err) {
      res.status(404).json({ erro: err.message });
    }
  }

  // CONTAR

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