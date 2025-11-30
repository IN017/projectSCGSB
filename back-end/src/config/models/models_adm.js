const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

/**
 * Modelo da tabela 'administradores'
 * Representa os usuários com acesso administrativo ao sistema.
 */
const Administrador = sequelize.define("Administrador", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },

  nome: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      notEmpty: { msg: "O nome não pode estar vazio." },
      len: {
        args: [2, 50],
        msg: "O nome deve ter entre 2 e 50 caracteres."
      }
    }
  },

  sobrenome: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      notEmpty: { msg: "O sobrenome não pode estar vazio." },
      len: {
        args: [2, 50],
        msg: "O sobrenome deve ter entre 2 e 50 caracteres."
      }
    }
  },

  nivel_acesso: {
    type: DataTypes.ENUM("administrador", "gerente", "funcionario"),
    allowNull: false,
    defaultValue: "administrador",
    validate: {
      isIn: {
        args: [["administrador", "gerente", "funcionario"]],
        msg: "O nível de acesso deve ser 'administrador', 'gerente' ou 'funcionario'."
      }
    }
  },

  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: {
      name: "email",
      msg: "Este e-mail já está cadastrado no sistema."
    },
    validate: {
      isEmail: { msg: "Informe um e-mail válido." },
      notEmpty: { msg: "O campo e-mail é obrigatório." }
    }
  },

  senha: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: { msg: "A senha é obrigatória." },
      len: {
        args: [6, 255],
        msg: "A senha deve conter no mínimo 6 caracteres."
      }
    }
  },

  data_criado: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }

}, {
  tableName: "administrador",
  timestamps: false,
  underscored: true, // usa padrão nome_coluna em vez de nomeColuna
  indexes: [
    { unique: true, fields: ["email"] }
  ]
});

module.exports = Administrador