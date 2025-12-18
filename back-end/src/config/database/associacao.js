const Administrador = require("../models/models_adm");
const Funcionario = require("../models/models_funcionario");
const Servico = require("../models/model_servico");
const Agendamento = require("../models/models_agendamento");
const Pagamento = require("../models/models_pagamento");
const Cliente = require("../models/models_cliente");
const Telefone = require("../models/models_telefone")
const Categoria = require("../models/models_categoria")

// ADMINISTRADOR
Administrador.hasMany(Funcionario, { foreignKey: "administradorId", as: "funcionarios", onDelete: "CASCADE", onUpdate: "CASCADE" });
Funcionario.belongsTo(Administrador, { foreignKey: "administradorId", as: "administrador" });

Administrador.hasMany(Servico, { foreignKey: "administradorId", as: "servicos", onDelete: "CASCADE", onUpdate: "CASCADE" });
Servico.belongsTo(Administrador, { foreignKey: "administradorId", as: "administrador" });

// FUNCIONÁRIO
Funcionario.hasMany(Agendamento, { foreignKey: "funcionarioId", as: "agendamentos", onDelete: "CASCADE", onUpdate: "CASCADE" });
Agendamento.belongsTo(Funcionario, { foreignKey: "funcionarioId", as: "funcionario" });

// SERVIÇO
Servico.hasMany(Agendamento, { foreignKey: "servicoId", as: "agendamentos", onDelete: "CASCADE", onUpdate: "CASCADE" });
Agendamento.belongsTo(Servico, { foreignKey: "servicoId", as: "servico" });

//CATEGORIA e SERVIÇO

Categoria.hasMany(Servico,{foreignKey:"categoriaId",as:"servicos",onDelete:"CASCADE",onUpdate:"CASCADE"});
Servico.belongsTo(Categoria,  {foreignKey:"categoriaId", as:"categoria"});

//CATEGORIA e FUNCIONARIO

Categoria.hasMany(Funcionario,{foreignKey:"categoriaId",as:"funcionarios",onDelete:"RESTRICT",onUpdate:"CASCADE"});
Funcionario.belongsTo(Categoria,  {foreignKey:"categoriaId", as:"categoria"});

// Cliente  Telefone
Cliente.hasMany(Telefone, {foreignKey: "id_dono", as:"telefones"});
Telefone.belongsTo(Cliente, {foreignKey:"id_dono", as:"cliente"})

// CLIENTE
Cliente.hasMany(Agendamento, { foreignKey: "clienteId", as: "agendamentos", onDelete: "CASCADE", onUpdate: "CASCADE" });
Agendamento.belongsTo(Cliente, { foreignKey: "clienteId", as: "cliente" });

Cliente.hasMany(Pagamento, { foreignKey: "clienteId", as: "pagamentos", onDelete: "CASCADE", onUpdate: "CASCADE" });
Pagamento.belongsTo(Cliente, { foreignKey: "clienteId", as: "cliente" });

// AGENDAMENTO ↔ PAGAMENTO
Agendamento.hasOne(Pagamento, { foreignKey: "agendamentoId", as: "pagamento", onDelete: "CASCADE", onUpdate: "CASCADE" });
Pagamento.belongsTo(Agendamento, { foreignKey: "agendamentoId", as: "agendamento" });

module.exports = { Administrador, Funcionario, Servico, Agendamento, Pagamento, Cliente };