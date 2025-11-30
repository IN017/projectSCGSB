const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

/**
 * Modelo de Agendamento
 * Representa os agendamentos realizados pelos clientes com funcionários e serviços.
 */
const Agendamento = sequelize.define(
  "Agendamento",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    data_hora: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        notEmpty: { msg: "A data e hora do agendamento são obrigatórias." },
        isDate: { msg: "Data e hora inválidas." },
      },
    },
    observacao: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: {
          args: [0, 500],
          msg: "A observação deve ter no máximo 500 caracteres.",
        },
      },
    },
    status: {
      type: DataTypes.ENUM("pendente", "confirmado", "cancelado", "concluido"),
      allowNull: false,
      defaultValue: "pendente",
    },
    funcionarioId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "funcionario", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    servicoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "servico", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    clienteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "cliente", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    tableName: "agendamento",
    timestamps: false,
    underscored: true,
    freezeTableName: true,
  }
);

module.exports = Agendamento;