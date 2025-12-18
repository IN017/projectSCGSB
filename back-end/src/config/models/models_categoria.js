const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

const Categoria = sequelize.define(
  "Categoria",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    nome: {
      type: DataTypes.STRING(70),
      allowNull: false,
      unique: {
        name: "unique_nome_categoria",
        msg: "Já existe uma categoria com esse nome.",
      },
      validate: {
        notEmpty: {
          msg: "O nome da categoria é obrigatório.",
        },
        len: {
          args: [2, 70],
          msg: "O nome deve ter entre 2 e 70 caracteres.",
        },
      },
    },

    descricao: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: {
          args: [0, 500],
          msg: "A descrição pode ter até 500 caracteres.",
        },
      },
    },

    ordem: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: "categoria",
    freezeTableName: true,
    underscored: true,

    // timestamps automáticos (Sequelize controla)
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Categoria;
