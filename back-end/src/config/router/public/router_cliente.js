const express = require("express");
const router = express.Router();
const ClienteController = require("../../controllers/controller_cliente");

// Rotas públicas
router.post("/cadastrar", ClienteController.criar);
router.post("/login", ClienteController.login);

module.exports = router;