const Agendamento = require("../models/models_agendamento");
const Cliente = require("../models/models_cliente");
const Funcionario = require("../models/models_funcionario");
const Servico = require("../models/model_servico");

class AgendamentoService {

  // Criar agendamento
  static async criarAgendamento(dados) {
    try {
      const { clienteId, funcionarioId, servicoId, data_hora, observacao, status } = dados;

      if (!clienteId || !funcionarioId || !servicoId || !data_hora) {
        throw new Error("Cliente, Funcionário, Serviço e Data/Hora são obrigatórios.");
      }

      // Verifica se os IDs existem
      const cliente = await Cliente.findByPk(id);
      if (!cliente) throw new Error("Cliente não encontrado.");

      const funcionario = await Funcionario.findByPk(id);
      if (!funcionario) throw new Error("Funcionário não encontrado.");

      const servico = await Servico.findByPk(id);
      if (!servico) throw new Error("Serviço não encontrado.");

      // Cria agendamento
      const agendamento = await Agendamento.create({
        clienteId,
        funcionarioId,
        servicoId,
        data_hora,
        observacao: observacao || "",
        status: status || "pendente"
      });

      // Retorna com relações para debug/uso
      return await Agendamento.findByPk(agendamento.id, {
        include: [
          { model: Cliente, attributes: ["id", "nome", "sobrenome", "email"] },
          { model: Funcionario, attributes: ["id", "nome", "sobrenome"] },
          { model: Servico, attributes: ["id", "nome", "preco"] }
        ]
      });

    } catch (error) {
      console.error("Erro ao criar agendamento:", error.message);
      throw new Error(error.message);
    }
  }

  // Listar todos os agendamentos
  static async listarAgendamentos() {
    return await Agendamento.findAll({
      order: [["data_hora", "ASC"]],
      include: [
        { model: Cliente, attributes: ["id", "nome", "sobrenome", "email"] },
        { model: Funcionario, attributes: ["id", "nome", "sobrenome"] },
        { model: Servico, attributes: ["id", "nome", "preco"] }
      ]
    });
  }

  // Buscar agendamento por ID
  static async buscarPorId(id) {
    const agendamento = await Agendamento.findByPk(id, {
      include: [
        { model: Cliente, attributes: ["id", "nome", "sobrenome", "email"] },
        { model: Funcionario, attributes: ["id", "nome", "sobrenome"] },
        { model: Servico, attributes: ["id", "nome", "preco"] }
      ]
    });
    if (!agendamento) throw new Error("Agendamento não encontrado.");
    return agendamento;
  }

  // Atualizar agendamento
  static async atualizarAgendamento(id, dados) {
    const agendamento = await this.buscarPorId(id);
    return await agendamento.update(dados);
  }

  // Deletar agendamento
  static async deletarAgendamento(id) {
    const agendamento = await this.buscarPorId(id);
    await agendamento.destroy();
    return true;
  }

  // Contar agendamentos
  static async contarAgendamento() {
    return await Agendamento.count();
  }
}

module.exports = AgendamentoService;