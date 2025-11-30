const bcrypt = require("bcryptjs");

const SALT_ROUNDS = 10; // Número de saltos para o hash (mais alto = mais seguro, mas mais lento)

module.exports = {

  // Gerar hash da senha
  hashSenha: async (senha) => {
    const hash = await bcrypt.hash(senha, SALT_ROUNDS);
    return hash;
  },

  // Comparar senha enviada com hash armazenado
  compararSenha: async (senha, hash) => {
    return await bcrypt.compare(senha, hash);
  }

};