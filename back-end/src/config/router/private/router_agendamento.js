const express = require("express");
const router = express.Router();
const AgendamentoController = require("../../controllers/controllers_agendamento");
const autenticar = require("../../middlewares/auth"); // middleware de autenticação

// Rotas
router.get("/count", autenticar(), AgendamentoController.contar);
router.get("/verificar", autenticar(), AgendamentoController.verificarHorario);
router.post("/cadastrar", autenticar(), AgendamentoController.criar);
router.get("/", autenticar(), AgendamentoController.listar);
router.get("/cliente", autenticar(), AgendamentoController.listarAgendamentoPorIdCliente);
router.get("/:id", autenticar(), AgendamentoController.buscar);
router.put("/:id", autenticar(), AgendamentoController.atualizar);
router.delete("/:id", autenticar(), AgendamentoController.deletar);

module.exports = router;