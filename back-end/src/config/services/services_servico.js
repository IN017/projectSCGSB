const Servico = require("../models/model_servico");

class ServicoService {

  // Criar serviço
  static async criarServico(data, administradorId) {
    if(!administradorId) throw new Error("Administrador não definido")

    const payload = {...data, administradorId};
    
    const servico = await Servico.create(payload);
    return servico;
  }

  // Listar todos os serviços
  static async listarServicos() {
    return await Servico.findAll({ order: [["nome", "ASC"]] });
  }

  // Buscar serviço por ID
  static async buscarPorId(id) {
    const servico = await Servico.findByPk(id);
    if (!servico) throw new Error("Serviço não encontrado");
    return servico;
  }

  // Atualizar serviço
  static async atualizarServico(id, dados) {
    const servico = await this.buscarPorId(id);
    return await servico.update(dados);
  }

  // Deletar serviço
  static async deletarServico(id) {
    const servico = await this.buscarPorId(id);
    await servico.destroy();
    return true;
  }


  
   // Retorna a quantidade total de Servicos
   
  static async contarServicos() {
    try {
      const total = await Servico.count();
      return total;
    } catch (error) {
      console.error("Erro ao contar serviço:", error.message);
      throw new Error("Erro ao contar serviço.");
    }
  }

}

module.exports = ServicoService;