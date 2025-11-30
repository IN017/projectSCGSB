const Telefone = require("../models/models_telefone");

/**
 * Criar um telefone para um dono específico
 * Tabela Poliformica
 * @param {Object} dados - dados do telefone
 * @returns {Promise<Telefone>}
 */
async function criarTelefone(dados) {
  return await Telefone.create(dados);
}

/**
 * Listar todos os telefones ou por dono
 * @param {string|null} pertence - tipo do dono (cliente, funcionario, administrador)
 * @param {number|null} id_dono - id do dono
 * @returns {Promise<Array<Telefone>>}
 */
async function listarTelefones(pertence = null, id_dono = null) {
  const where = {};
  if (pertence) where.pertence = pertence;
  if (id_dono) where.id_dono = id_dono;
  return await Telefone.findAll({ where });
}

/**
 * Atualizar telefone específico
 */
async function atualizarTelefone(pertence, id_dono, telefoneId, dados) {
  const telefone = await Telefone.findOne({
    where: { id: telefoneId, pertence, id_dono },
  });

  if (!telefone) throw new Error("Telefone não encontrado.");
  return await telefone.update(dados);
}

/**
 * Deletar um telefone específico
 */
async function deletarTelefone(pertence, id_dono, telefoneId) {
  const telefone = await Telefone.findOne({
    where: { id: telefoneId, pertence, id_dono },
  });

  if (!telefone) throw new Error("Telefone não encontrado.");
  await telefone.destroy();
  return { message: "Telefone removido com sucesso." };
}

/**
 * Deletar todos os telefones de um dono específico
 */
async function deletarTodosTelefones(pertence, id_dono) {
  const total = await Telefone.destroy({
    where: { pertence, id_dono },
  });
  return { message:`${total} telefones removidos.` };
}

module.exports = {
  criarTelefone,
  listarTelefones,
  atualizarTelefone,
  deletarTelefone,
  deletarTodosTelefones,
};