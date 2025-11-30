const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

const Pagamento = sequelize.define(
  "Pagamento",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    data_pagamento: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      validate: {
        isDate: { msg: "A data do pagamento deve ser válida." },
      },
    },
    forma_pagamento: {
      type: DataTypes.ENUM("dinheiro", "cartão"),
      allowNull: false,
      validate: {
        isIn: {
          args: [["dinheiro", "cartão"]],
          msg: "A forma de pagamento deve ser 'dinheiro' ou 'cartão'.",
        },
      },
    },
    valor: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: { msg: "O valor deve ser um número decimal válido." },
        min: { args: [0.01], msg: "O valor deve ser maior que zero." },
      },
    },
    agendamentoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "agendamento",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    clienteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "cliente",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    tableName: "pagamento",
    timestamps: false,
    underscored: true,
    freezeTableName: true,
    indexes: [
      {
        fields: ["forma_pagamento"],
      },
      {
        fields: ["data_pagamento"],
      },
    ],
  }
);

module.exports = Pagamento;