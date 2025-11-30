const PagamentoService = require("../services/services_pagamento");

class PagamentoController {

  static async criar(req, res) {
    try {
      const pagamento = await PagamentoService.criarPagamento(req.body);
      res.status(201).json({ mensagem: "Pagamento registrado com sucesso!", pagamento });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  static async listar(req, res) {
    try {
      const pagamentos = await PagamentoService.listarPagamentos();
      res.status(200).json(pagamentos);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  static async buscar(req, res) {
    try {
      const pagamento = await PagamentoService.buscarPorId(req.params.id);
      res.status(200).json(pagamento);
    } catch (err) {
      res.status(404).json({ erro: err.message });
    }
  }

  static async atualizar(req, res) {
    try {
      const pagamento = await PagamentoService.atualizarPagamento(req.params.id, req.body);
      res.status(200).json({ mensagem: "Pagamento atualizado com sucesso!", pagamento });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  static async deletar(req, res) {
    try {
      await PagamentoService.deletarPagamento(req.params.id);
      res.status(200).json({ mensagem: "Pagamento deletado com sucesso!" });
    } catch (err) {
      res.status(404).json({ erro: err.message });
    }
  }

  static async contar(req, res) {
    try {
      const total = await PagamentoService.contarPagamentos();
      res.status(200).json({ count: total });
    } catch (error) {
      res.status(500).json({ erro: error.message });
    }
  }

}

module.exports = PagamentoController;