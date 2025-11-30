const express = require("express");
const router = express.Router();
const ClienteController = require("../../controllers/controller_cliente");
const autenticar = require("../../middlewares/auth"); // middleware JWT



router.get("/count", autenticar, ClienteController.contar);
// ====================
// === ROTAS PÚBLICAS ===
// ====================
router.post("/cadastrar", ClienteController.criar);
router.post("/login", ClienteController.login);

// ====================
// === ROTAS PRIVADAS ===
// Cliente logado precisa passar token JWT
// ====================

router.get("/", autenticar, ClienteController.listar);
router.get("/:id", autenticar, ClienteController.buscarPorId);
router.put("/:id", autenticar, ClienteController.atualizar);
router.delete("/:id", autenticar, ClienteController.apagar);

module.exports = router;