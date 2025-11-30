const {
  criarTelefone,
  listarTelefones,
  atualizarTelefone,
  deletarTelefone,
  deletarTodosTelefones,
} = require("../services/services_telefone");

/**
 * Criar telefone
 */
async function criar(req, res) {
  try {
    const telefone = await criarTelefone(req.body);
    res.status(201).json(telefone);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

/**
 * Listar telefones (todos ou por dono)
 */
async function listar(req, res) {
  try {
    const { pertence, id_dono } = req.query;
    const telefones = await listarTelefones(pertence, id_dono);
    res.status(200).json(telefones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

/**
 * Atualizar telefone
 */
async function atualizar(req, res) {
  try {
    const { pertence, id_dono, telefoneId } = req.params;
    const telefone = await atualizarTelefone(
      pertence,
      Number(id_dono),
      Number(telefoneId),
      req.body
    );
    res.status(200).json(telefone);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

/**
 * Deletar telefone único
 */
async function deletar(req, res) {
  try {
    const { pertence, id_dono, telefoneId } = req.params;
    const result = await deletarTelefone(pertence, Number(id_dono), Number(telefoneId));
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

/**
 * Deletar todos os telefones de um dono
 */
async function deletarTodos(req, res) {
  try {
    const { pertence, id_dono } = req.params;
    const result = await deletarTodosTelefones(pertence, Number(id_dono));
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = {
  criar,
  listar,
  atualizar,
  deletar,
  deletarTodos,
}