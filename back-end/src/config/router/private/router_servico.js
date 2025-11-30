const express = require("express");
const router = express.Router();
const ServicoController = require("../../controllers/controllers_servico");
const autenticar = require("../../middlewares/auth"); // protege rotas

//Rota count - retorna quantidade de clientes
router.get("/count", autenticar, ServicoController.contar);

// Rotas protegidas com JWT
router.post("/",autenticar, ServicoController.criar);
router.get("/", autenticar, ServicoController.listar);
router.get("/:id", autenticar, ServicoController.buscar);
router.put("/:id", autenticar, ServicoController.atualizar);
router.delete("/:id", autenticar, ServicoController.deletar);

module.exports = router;