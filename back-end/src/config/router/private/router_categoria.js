const express = require("express");
const router = express.Router();
const CategoriaController = require("../../controllers/controller_categoria");
const autenticar = require("../../middlewares/auth"); // protege rotas



//Rota count - retorna quantidade de clientes
router.get("/count" , autenticar(),  CategoriaController.contar);
router.post("/", autenticar(), CategoriaController.criar);
router.get("/", autenticar(), CategoriaController.listar);
router.get("/:id", autenticar(), CategoriaController.buscar);
router.put("/:id", autenticar(), CategoriaController.atualizar);
router.delete("/:id", autenticar(), CategoriaController.deletar);



module.exports = router;