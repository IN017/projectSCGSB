const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

/**
 * Modelo de Serviço
 * Vai Representa os serviços oferecidos no salão 
 */
const Servico = sequelize.define(
  "Servico",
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
      validate: {
        notEmpty: { msg: "O nome do serviço é obrigatório." },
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

    duracao: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: {
          args: [5],
          msg: "A duração mínima é de 5 minutos.",
        },
        max: {
          args: [480],
          msg: "A duração máxima é de 480 minutos (8 horas).",
        },
      },
    },

    imagem:{
      type: DataTypes.STRING,
      allowNull: true,
    },

    preco: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: {
          args: [0],
          msg: "O preço não pode ser negativo.",
        },
        isDecimal: { msg: "O preço deve ser um número decimal válido." },
      },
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

    categoriaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "categoria",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    tableName: "servico",
    freezeTableName: true,
    underscored: true,
    // timestamps automáticos (Sequelize controla)
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [
      {
        unique: true,
        fields:["nome", "categoria_id"],
        name:"unique_servico_por_categoria"
      }
    ]
  }
);

module.exports = Servico;