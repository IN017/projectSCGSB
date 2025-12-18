const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

// Modelo Telefone

const Telefone = sequelize.define(
  "Telefone",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    numero_telefone: {
      type: DataTypes.STRING(15),
      allowNull: false,
      validate: {
        len: {
          args: [9, 15],
          msg: "O número de telefone deve ter entre 9 e 15 dígitos.",
        },
        isNumeric: {
          msg: "O número de telefone deve conter apenas números.",
        },
      },
    },

    tipo_telefone: {
      type: DataTypes.ENUM("pessoal", "profissional", "residencial"),
      allowNull: false,
      defaultValue: "pessoal",
    },

    pertence: {
      type: DataTypes.ENUM("cliente", "funcionario", "administrador"),
      allowNull: false,
      comment: "Define a quem pertence o telefone.",
    },

    id_dono: {
      type: DataTypes.INTEGER,
      allowNull: false,
      comment: "ID do dono do telefone (cliente, funcionário ou administrador).",
    },
  },
  {
    tableName: "telefone",
    freezeTableName: true,
    underscored: true,

    // timestamps automáticos (Sequelize controla)
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [
      {
        fields: ["numero_telefone"],
        unique: true,
      },
    ],
  }
);

module.exports = Telefone