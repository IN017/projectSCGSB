const express = require("express");
const router = express.Router();
const CategoriaController = require("../../controllers/controller_categoria");

router.get("/categorias-com-servicos", CategoriaController.listarComServicos);

module.exports = router;