const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

/**
 * Modelo de Cliente
 * Representa os clientes do salão de beleza.
 */
const Cliente = sequelize.define(
  "Cliente",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    nome: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: { msg: "O nome é obrigatório." },
        len: {
          args: [2, 50],
          msg: "O nome deve ter entre 2 e 50 caracteres.",
        },
      },
      set(value) {
        this.setDataValue("nome", value.trim());
      },
    },

    sobrenome: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: { msg: "O sobrenome é obrigatório." },
        len: {
          args: [2, 50],
          msg: "O sobrenome deve ter entre 2 e 50 caracteres.",
        },
      },
      set(value) {
        this.setDataValue("sobrenome", value.trim());
      },
    },

    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: {
        msg: "Este e-mail já está cadastrado.",
      },
      validate: {
        notEmpty: { msg: "O e-mail é obrigatório." },
        isEmail: { msg: "Formato de e-mail inválido." },
      },
      set(value) {
        this.setDataValue("email", value.trim().toLowerCase());
      },
    },

    senha: {
      type: DataTypes.STRING(255), // armazena HASH bcrypt
      allowNull: false,
      validate: {
        notEmpty: { msg: "A senha é obrigatória." },
      },
    },

    role: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: "cliente",
    },

    data_criado: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "cliente",
    timestamps: false, // estás a usar data_criado manualmente
    underscored: true,
    freezeTableName: true,
  }
);

module.exports = Cliente;