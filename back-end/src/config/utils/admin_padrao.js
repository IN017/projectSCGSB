require("dotenv").config();
const Administrador = require("../models/models_adm");
const { hashSenha } = require("../helpers_bcrypt/encrypt");

// Criar o admin padrão

async function criarAdminPadrao() {
  try {
    const nome = process.env.ADMIN_NOME;
    const sobrenome = process.env.ADMIN_SOBRENOME;
    const nivel = process.env.ADMIN_NIVEL;
    const email = process.env.ADMIN_EMAIL;
    const senha = process.env.ADMIN_SENHA;

    if (!nome || !sobrenome || !nivel || !email || !senha) {
      console.log(" Admin padrão não criado — variáveis faltando no .env");
      return;
    }

    const existe = await Administrador.findOne({ where: { email } });

    if (existe) {
      console.log("Admin padrão já existe. Nada a criar.");
      return;
    }

    const senhaHash = await hashSenha(senha);

    await Administrador.create({
      nome,
      sobrenome,
      nivel_acesso: nivel,
      email,
      senha: senhaHash
    });

    console.log(" Administrador padrão criado com sucesso!");
  } catch (err) {
    console.error(" Erro ao criar admin padrão:", err.message);
  }
}

module.exports = criarAdminPadrao;