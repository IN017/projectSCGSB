const express = require("express");
const router = express.Router();
const FuncionarioController = require("../../controllers/controllers_funcionario");
const autenticar = require("../../middlewares/auth");

//Rota count - retorna quantidade de funcionarios
router.get("/count", FuncionarioController.contar);
router.post("/cadastrar",  FuncionarioController.criar);
router.get("/",  FuncionarioController.listar);
router.get("/:id",  FuncionarioController.buscarPorId);
router.put("/:id",  FuncionarioController.atualizar);
router.delete("/:id",  FuncionarioController.deletar);

module.exports = router;