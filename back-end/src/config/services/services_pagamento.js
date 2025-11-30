const Pagamento = require("../models/models_pagamento");

class PagamentoService {

  // Criar pagamento
  static async criarPagamento(data) {
    if (data.valor < 0) throw new Error("Valor do pagamento não pode ser negativo");
    if (!["dinheiro", "cartão"].includes(data.forma_pagamento)) {
      throw new Error("Forma de pagamento inválida");
    }
    const pagamento = await Pagamento.create(data);
    return pagamento;
  }

  // Listar todos os pagamentos
  static async listarPagamentos() {
    return await Pagamento.findAll({ order: [["data_pagamento", "DESC"]] });
  }

  // Buscar pagamento por ID
  static async buscarPorId(id) {
    const pagamento = await Pagamento.findByPk(id);
    if (!pagamento) throw new Error("Pagamento não encontrado");
    return pagamento;
  }

  // Atualizar pagamento
  static async atualizarPagamento(id, dados) {
    const pagamento = await this.buscarPorId(id);
    return await pagamento.update(dados);
  }

  // Deletar pagamento
  static async deletarPagamento(id) {
    const pagamento = await this.buscarPorId(id);
    await pagamento.destroy();
    return true;
  }

   /**
   * Retorna a quantidade total de Pagamentos
   */
  static async contarPagamentos() {
    try {
      const total = await Pagamento.count();
      return total;
    } catch (error) {
      console.error("Erro ao contar Pagamentos:", error.message);
      throw new Error("Erro ao contar Pagamentos.");
    }
  }

}

module.exports = PagamentoService;