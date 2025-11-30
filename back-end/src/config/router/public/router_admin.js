const express = require("express");
const router = express.Router();
const AdministradorController = require("../../controllers/controllers_admin");

//  Rota para cadastrar novo administrador (pode ser aberta apenas para o primeiro cadastro)
router.post("/cadastrar", AdministradorController.criar);

// Rota de login — pública
router.post("/login", AdministradorController.login);

module.exports = router;