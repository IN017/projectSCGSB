const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

// Modelo de Agendamentos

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
      references: { model: "Funcionario", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    servicoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Servico", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    clienteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Cliente", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    tableName: "agendamento",
    freezeTableName: true,
    underscored: true,

    // timestamps automáticos (Sequelize controla)
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Agendamento;