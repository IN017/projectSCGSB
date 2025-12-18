const express = require("express");
const router = express.Router();
const FuncionarioController = require("../../controllers/controllers_funcionario");

// Rotas públicas (acessíveis sem token)
router.get("/categoria/:categoriaId", FuncionarioController.listarPorCategoria);

router.post("/login", FuncionarioController.login);

module.exports = router;