const Servico = require("../models/model_servico");
const Categoria = require("../models/models_categoria");

class ServicoService {

  static async criarServico(data, administradorId) {
    if (!administradorId) {
      throw new Error("Administrador não definido.");
    }

    const { nome, categoriaId } = data;

    // Verificar se categoria existe
    const categoria = await Categoria.findByPk(categoriaId);
    if (!categoria) {
      throw new Error("Categoria não encontrada.");
    }

    // Verificar duplicação
    const existe = await Servico.findOne({
      where: { nome, categoriaId }
    });

    if (existe) {
      throw new Error(
        "Já existe um serviço com este nome nesta categoria."
      );
    }

    return await Servico.create({
      ...data,
      administradorId,
    });
  }

  static async listarServicos() {
    return await Servico.findAll({
      order: [["nome", "ASC"]],
      include: {
        model: Categoria,
        as: "categoria",
        attributes: ["id", "nome"],
      },
    });
  }

  static async buscarPorId(id) {
    const servico = await Servico.findByPk(id, {
      include: {
        model: Categoria,
        as: "categoria",
        attributes: ["id", "nome"],
      },
    });

    if (!servico) {
      throw new Error("Serviço não encontrado.");
    }

    return servico;
  }

  static async atualizarServico(id, dados) {
    const servico = await this.buscarPorId(id);

    // Evitar duplicação ao atualizar
    if (dados.nome || dados.categoriaId) {
      const existe = await Servico.findOne({
        where: {
          nome: dados.nome || servico.nome,
          categoriaId: dados.categoriaId || servico.categoriaId,
        },
      });

      if (existe && existe.id !== servico.id) {
        throw new Error(
          "Já existe um serviço com este nome nesta categoria."
        );
      }
    }

    return await servico.update(dados);
  }

  static async deletarServico(id) {
    const servico = await this.buscarPorId(id);
    await servico.destroy();
  }

  static async contarServicos() {
    return await Servico.count();
  }
}

module.exports = ServicoService;