const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const sequelize = require("../src/config/database/db");
const criar_admin_padrao = require("../src/config/utils/admin_padrao")

// Configuração inicial
dotenv.config();
const app = express();
const PORT = process.env.PORTSERVER;
console.log(PORT)

// Middlewares globais
app.use(cors());
app.use(express.json());

// Mensagem de teste inicial
app.get("/", (_, res) => {
  res.send("Seja bem-vindo à API do Sistema de Gestão de Salão de Beleza!");
});


// Rotas públicas
const adminPublicRoutes = require("../src/config/router/public/router_admin");
const clientePublicRoutes = require("../src/config/router/public/router_cliente");
const funcionarioPublicRoutes = require("../src/config/router/public/router_funcionario");
const categoriaPublicRoutes = require("../src/config/router/public/router_categoria")


// Rotas privadas
const adminPrivateRoutes = require("../src/config/router/private/router_admin");
const clientePrivateRoutes = require("../src/config/router/private/router_cliente");
const funcionarioPrivateRoutes = require("../src/config/router/private/router_funcionario");
const agendamentoPrivateRoutes = require("../src/config/router/private/router_agendamento")
const servicosPrivateRoutes = require("../src/config/router/private/router_servico")
const pagamentosPrivatesRoutes = require("../src/config/router/private/router_pagamento")
const telefonesPrivatesRoutes = require("../src/config/router/private/router_telefone")
const categoriaPrivatesRoutes = require("../src/config/router/private/router_categoria")


// Rotas públicas
app.use("/api/public/admin", adminPublicRoutes);
app.use("/api/public/cliente", clientePublicRoutes);
app.use("/api/public/funcionario", funcionarioPublicRoutes);
app.use("/api/public/categoria", categoriaPublicRoutes);

// Rotas privadas com (JWT)
app.use("/api/private/admin", adminPrivateRoutes);
app.use("/api/private/cliente", clientePrivateRoutes);
app.use("/api/private/funcionario", funcionarioPrivateRoutes);
app.use("/api/private/agendamento", agendamentoPrivateRoutes);
app.use("/api/private/servicos", servicosPrivateRoutes);
app.use("/api/private/pagamento", pagamentosPrivatesRoutes);
app.use("/api/private/telefone", telefonesPrivatesRoutes);
app.use("/api/private/categoria", categoriaPrivatesRoutes);



require("../src/config/database/associacao");


sequelize.sync({alert:false})
  .then(async() => {
    console.log("Tabelas sincronizadas com sucesso!");
    await criar_admin_padrao();
  })
  .catch((err) => {
    console.error("Erro ao sincronizar tabelas:", err.message);
  });

const path = require("path");
app.use(
  "/uploads",
  express.static(path.join(__dirname, "../src/uploads"))
);



app.listen(PORT, () => {
  console.log(`Servidor rodando em: http://localhost:${PORT}`);
});