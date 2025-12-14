const express = require("express");
const router = express.Router();
const ClienteController = require("../../controllers/controller_cliente");
const autenticar = require("../../middlewares/auth"); // middleware JWT



router.get("/count",ClienteController.contar);
router.get("/", ClienteController.listar);
router.get("/:id",  ClienteController.buscarPorId);
router.put("/:id",  ClienteController.atualizar);
router.delete("/:id",  ClienteController.apagar);

module.exports = router;