const express = require("express");
const router = express.Router();
const TelefoneController = require("../../controllers/controllers_telefone");
const autenticar = require("../../middlewares/auth"); // protege rotas

// Criar telefone
router.post("/", autenticar, TelefoneController.criar);

// Listar todos ou por dono (via query params)
router.get("/", autenticar, TelefoneController.listar);

// Atualizar telefone
router.put("/:pertence/:id_dono/:telefoneId", autenticar, TelefoneController.atualizar);

// Deletar telefone específico
router.delete("/:pertence/:id_dono/:telefoneId", autenticar, TelefoneController.deletar);

// Deletar todos os telefones de um dono
router.delete("/:pertence/:id_dono", autenticar, TelefoneController.deletarTodos);

module.exports = router;