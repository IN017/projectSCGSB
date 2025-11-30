const Administrador = require("../models/models_adm");
const Funcionario = require("../models/models_funcionario");
const Servico = require("../models/model_servico");
const Agendamento = require("../models/models_agendamento");
const Pagamento = require("../models/models_pagamento");
const Cliente = require("../models/models_cliente");

// ADMINISTRADOR RELATIONSHIPS
  
Administrador.hasMany(Funcionario, {
  foreignKey: "administradorId",
  as: "funcionarios",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Funcionario.belongsTo(Administrador, {
  foreignKey: "administradorId",
  as: "administrador",
});

Administrador.hasMany(Servico, {
  foreignKey: "administradorId",
  as: "servicos",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Servico.belongsTo(Administrador, {
  foreignKey: "administradorId",
  as: "administrador",
});

 // FUNCIONÁRIO RELATIONSHIPS

Funcionario.hasMany(Agendamento, {
  foreignKey: "funcionarioId",
  as: "agendamentos",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Agendamento.belongsTo(Funcionario, {
  foreignKey: "funcionarioId",
  as: "funcionario",
});

 // SERVIÇO RELATIONSHIPS
 
Servico.hasMany(Agendamento, {
  foreignKey: "servicoId",
  as: "agendamentos",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Agendamento.belongsTo(Servico, {
  foreignKey: "servicoId",
  as: "servico",
});


  // CLIENTE RELATIONSHIPS
  
Cliente.hasMany(Agendamento, {
  foreignKey: "clienteId",
  as: "agendamentos",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Agendamento.belongsTo(Cliente, {
  foreignKey: "clienteId",
  as: "cliente",
});

Cliente.hasMany(Pagamento, {
  foreignKey: "clienteId",
  as: "pagamentos",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Pagamento.belongsTo(Cliente, {
  foreignKey: "clienteId",
  as: "cliente",
});


// AGENDAMENTO & PAGAMENTO (1:1)

Agendamento.hasOne(Pagamento, {
  foreignKey: "agendamentoId",
  as: "pagamento",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Pagamento.belongsTo(Agendamento, {
  foreignKey: "agendamentoId",
  as: "agendamento",
});

// EXPORTAÇÃO DE TODOS OS MODELOS

module.exports = {
  Administrador,
  Funcionario,
  Servico,
  Agendamento,
  Pagamento,
  Cliente,
};