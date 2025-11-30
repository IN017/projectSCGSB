const express = require("express");
const router = express.Router();
const PagamentoController = require("../../controllers/controllers_pagamento");
const autenticar = require("../../middlewares/auth"); // protege rotas

//Rota count - retorna quantidade de clientes
router.get("/count", autenticar,PagamentoController.contar);


// Rotas protegidas com JWT
router.post("/", autenticar, PagamentoController.criar);
router.get("/", autenticar,PagamentoController.listar);
router.get("/:id", autenticar,PagamentoController.buscar);
router.put("/:id", autenticar,PagamentoController.atualizar);
router.delete("/:id", autenticar,PagamentoController.deletar);

module.exports = router;