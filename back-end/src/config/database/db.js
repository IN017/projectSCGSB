const { Sequelize } = require("sequelize");
require("dotenv").config();

/**
 * Cria a conexão com o banco de dados MySQL usando Sequelize.
 * As variáveis de ambiente são carregadas do arquivo .env.
 */
const sequelize = new Sequelize(
  process.env.DB_NAME,   // Nome do banco
  process.env.DB_USER,   // Usuário
  process.env.DB_PASS,   // Senha
  {
    host: process.env.DB_HOST || "localhost",
    dialect: process.env.DB_DIALECT || "mysql",
    logging: process.env.NODE_ENV === "development" ? console.log : false, // Log só em dev
    define: {
      freezeTableName: true,   // Evita pluralização automática
      underscored: true, 
            // Usa nomes_de_colunas com underscore
    },
    pool: {
      max: 10,        // Máximo de conexões no pool
      min: 0,         // Mínimo de conexões
      acquire: 30000, // Tempo máximo para tentar conectar
      idle: 10000,    // Tempo máximo que uma conexão pode ficar ociosa
    },
    timezone: "+00:00" // Garante horário UTC (ajustável conforme necessidade)
  }
);

// Testa a conexão ao inicializar
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Conectado ao banco de dados MySQL com sucesso!");
  } catch (error) {
    console.error("Erro ao conectar ao banco de dados:", error.message);
  }
})();

module.exports = sequelize;

