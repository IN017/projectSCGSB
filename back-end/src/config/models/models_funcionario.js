const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

// Modelo do Funcionario

const Funcionario = sequelize.define(
  "Funcionario",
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
        notEmpty: { msg: "O nome não pode estar vazio." },
        len: {
          args: [2, 50],
          msg: "O nome deve ter entre 2 e 50 caracteres.",
        },
      },
    },
    sobrenome: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: { msg: "O sobrenome não pode estar vazio." },
      },
    },
    cargo: {
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: { msg: "O cargo é obrigatório." },
      },
    },
    salario: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: { args: [0], msg: "O salário deve ser positivo." },
        isDecimal: { msg: "O salário deve ser um número decimal válido." },
      },
    },
    senha: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: { msg: "A senha é obrigatória." },
      },
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: {
        msg: "Este e-mail já está em uso.",
      },
      validate: {
        isEmail: { msg: "Forneça um e-mail válido." },
      },
    },
    categoriaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "categoria",
        key: "id",
      },
      onDelete: "RESTRICT",
      onUpdate: "CASCADE",
    },
    
    administradorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "administrador",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    tableName: "funcionario",
    freezeTableName: true,
    underscored: true,

    // timestamps automáticos (Sequelize controla)
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [
      {
        unique: true,
        fields: ["email"],
      },
    ],
  }
);

module.exports = Funcionario;