const express = require("express");
const router = express.Router();
const FuncionarioController = require("../../controllers/controllers_funcionario");
const autenticar = require("../../middlewares/auth");

//Rota count - retorna quantidade de clientes
router.get("/count", autenticar,FuncionarioController.contar);


// Rotas privadas (protegidas por JWT)
router.get("/", autenticar, FuncionarioController.listar);
router.get("/:id", autenticar, FuncionarioController.buscarPorId);
router.put("/:id", autenticar, FuncionarioController.atualizar);
router.delete("/:id", autenticar, FuncionarioController.deletar);

module.exports = router;