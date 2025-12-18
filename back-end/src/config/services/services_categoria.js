const Categoria = require("../models/models_categoria");
const Servico = require("../models/model_servico");

class CategoriaService {

  // Criar categoria
  static async criarCategoria(data) {
    if (!data.nome) {
      throw new Error("O nome da categoria é obrigatório.");
    }

    return await Categoria.create({
      nome: data.nome,
      descricao: data.descricao || null,
      ordem: data.ordem ?? 0,
    });
  }

  // Listar categorias
  static async listarCategorias() {
    return await Categoria.findAll({
      order: [
        ["ordem", "ASC"],
        ["nome", "ASC"],
      ],
    });
  }

  static async listarCategoriasComServicos() {
      return await Categoria.findAll({
          order:[["ordem", "ASC"]],
          include: [
              {
                  model:Servico,
                  as:"servicos",
                  required: false,
                  separate: true,
                order:[["nome","ASC"]],
              }
          ]
      })
  }

  // Buscar por ID
  static async buscarPorId(id) {
    const categoria = await Categoria.findByPk(id);

    if (!categoria) {
      throw new Error("Categoria não encontrada.");
    }

    return categoria;
  }

  // Atualizar categoria
  static async atualizarCategoria(id, dados) {
    if (Object.keys(dados).length === 0) {
      throw new Error("Nenhum dado enviado para atualização.");
    }
  
    const categoria = await this.buscarPorId(id);
  
    // Verificar duplicação apenas se o nome for alterado
    if (dados.nome) {
      const existe = await Categoria.findOne({
        where: { nome: dados.nome }
      });
  
      // Se existir outra categoria com o mesmo nome
      if (existe && existe.id !== categoria.id) {
        throw new Error("Já existe uma categoria com este nome.");
      }
    }
  
    return await categoria.update({
      nome: dados.nome ?? categoria.nome,
      descricao: dados.descricao ?? categoria.descricao,
      ordem: dados.ordem ?? categoria.ordem,
    });
  }

  
  // Deletar categoria
  // REGRA: não pode deletar se existir serviço associado
  static async deletarCategoria(id) {
    const categoria = await this.buscarPorId(id);

    const totalServicos = await Servico.count({
      where: { categoriaId: id },
    });

    if (totalServicos > 0) {
      throw new Error(
        "Não é possível deletar esta categoria porque possui serviços associados."
      );
    }

    await categoria.destroy();
    return true;
  }

  // Contar categorias
  static async contarCategorias() {
    return await Categoria.count();
  }
}

module.exports = CategoriaService;