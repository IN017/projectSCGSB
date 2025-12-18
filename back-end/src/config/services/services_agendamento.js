const { Agendamento, Cliente, Funcionario, Servico } = require("../database/associacao");

class AgendamentoService {

  static async criarAgendamento(dados) {
    const { clienteId, funcionarioId, servicoId, data_hora, observacao, status } = dados;

    if (!clienteId || !funcionarioId || !servicoId || !data_hora) {
      throw new Error("Cliente, Funcionário, Serviço e Data/Hora são obrigatórios.");
    }

    const cliente = await Cliente.findByPk(clienteId);
    if (!cliente) throw new Error("Cliente não encontrado.");

    const funcionario = await Funcionario.findByPk(funcionarioId);
    if (!funcionario) throw new Error("Funcionário não encontrado.");

    const servico = await Servico.findByPk(servicoId);
    if (!servico) throw new Error("Serviço não encontrado.");

    const agendamento = await Agendamento.create({
      clienteId, funcionarioId, servicoId, data_hora,
      observacao: observacao || "",
      status: status || "pendente"
    });

    return await Agendamento.findByPk(agendamento.id, {
      include: [
        { model: Cliente, as: "cliente", attributes: ["id", "nome", "sobrenome", "email"] },
        { model: Funcionario, as: "funcionario", attributes: ["id", "nome", "sobrenome"] },
        { model: Servico, as: "servico", attributes: ["id", "nome", "preco"] }
      ]
    });
  }

  static async listarAgendamentos() {
    return await Agendamento.findAll({
      order: [["data_hora", "ASC"]],
      include: [
        { model: Cliente, as: "cliente", attributes: ["id", "nome", "sobrenome", "email"] },
        { model: Funcionario, as: "funcionario", attributes: ["id", "nome", "sobrenome"] },
        { model: Servico, as: "servico", attributes: ["id", "nome", "preco"] }
      ]
    });
  }

  static async verificarHorarioOcupado(funcionarioId, data_hora) {
    if (!funcionarioId || !data_hora) {
      throw new Error("Funcionário e data/hora são obrigatórios.");
    }
  
    const agendamentoExistente = await Agendamento.findOne({
      where: {
        funcionarioId,
        data_hora
      }
    });
  
    return !!agendamentoExistente; // true se estiver ocupado, false se livre
  }


  static async listarAgendamentosPorcliente(clienteId){
    return await Agendamento.findAll({
      where:{clienteId},
      order:[["data_hora", "ASC"]],
      include:[{
        model: Cliente, as:"cliente", 
        attributes: ["id", "nome"] },
        {model: Funcionario, as:"funcionario", attributes:["id", "nome"]
      }, {model:Servico, as:"servico", attributes:["id","nome", "preco"]
    }
    ]
    })
  }

  static async buscarPorId(id) {
    const agendamento = await Agendamento.findByPk(id, {
      include: [
        { model: Cliente, as: "cliente", attributes: ["id", "nome", "sobrenome", "email"] },
        { model: Funcionario, as: "funcionario", attributes: ["id", "nome", "sobrenome"] },
        { model: Servico, as: "servico", attributes: ["id", "nome", "preco"] }
      ]
    });

    if (!agendamento) throw new Error("Agendamento não encontrado.");
    return agendamento;
  }

  static async atualizarAgendamento(id, dados) {
    const agendamento = await this.buscarPorId(id);
    return await agendamento.update(dados);
  }

  static async deletarAgendamento(id) {
    const agendamento = await this.buscarPorId(id);
    await agendamento.destroy();
    return true;
  }

  static async contarAgendamento() {
    return await Agendamento.count();
  }
}

module.exports = AgendamentoService;