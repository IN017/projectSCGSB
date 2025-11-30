const express = require("express");
const router = express.Router();
const AdministradorController = require("../../controllers/controllers_admin");
const autenticar = require("../../middlewares/auth");

// Listar todos administradores
router.get("/", autenticar, AdministradorController.listar);

// Buscar um administrador específico
router.get("/:id", autenticar, AdministradorController.buscarPorId);

// Atualizar administrador
router.put("/:id", autenticar, AdministradorController.atualizar);

// Excluir administrador
router.delete("/:id", autenticar, AdministradorController.excluir);

module.exports = router;