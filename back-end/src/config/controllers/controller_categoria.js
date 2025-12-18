const CategoriaService = require("../services/services_categoria");

class CategoriaController {

  // Criar categoria
  static async criar(req, res) {
    try {
      const categoria = await CategoriaService.criarCategoria(req.body);
      res.status(201).json({
        mensagem: "Categoria criada com sucesso!",
        categoria,
      });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  // Listar categorias
  static async listar(req, res) {
    try {
      const categorias = await CategoriaService.listarCategorias();
      res.status(200).json(categorias);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }



  static async listarComServicos(req, res) {
    try {
      const categorias = await CategoriaService.listarCategoriasComServicos();
      res.status(200).json(categorias);
    } catch (err) {
      res.status(500).json({ erro: err.message });
    }
  }

  // Buscar categoria por ID
  static async buscar(req, res) {
    try {
      const categoria = await CategoriaService.buscarPorId(req.params.id);
      res.status(200).json(categoria);
    } catch (err) {
      res.status(404).json({ erro: err.message });
    }
  }

  // Atualizar categoria
  static async atualizar(req, res) {
    try {
      const categoria = await CategoriaService.atualizarCategoria(
        req.params.id,
        req.body
      );
      res.status(200).json({
        mensagem: "Categoria atualizada com sucesso!",
        categoria,
      });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  // Deletar categoria
  static async deletar(req, res) {
    try {
      await CategoriaService.deletarCategoria(req.params.id);
      res.status(200).json({
        mensagem: "Categoria deletada com sucesso!",
      });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  }

  // Contar categorias
  static async contar(req, res) {
    try {
      const total = await CategoriaService.contarCategorias();
      res.status(200).json({ count: total });
    } catch (err) {
      res.status(500).json({ erro: err.message });
    }
  }
}

module.exports = CategoriaController;