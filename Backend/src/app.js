// Configuração principal da aplicação e registro das rotas.
const express = require("express");
const cors = require("cors");
const tasksRoutes = require("./routes/tasks.routes");
const { errorHandler } = require("./middlewares/errorHandler");

const app = express();

// Middlewares para CORS e recebimento de JSON.
app.use(cors());
app.use(express.json());

// Rotas da API de tarefas.

app.use("/api/tasks", tasksRoutes);

module.exports = app;