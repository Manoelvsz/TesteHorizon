

// Classe própria para erros previstos da aplicação (ex: 400, 404).
// Assim conseguimos diferenciar um erro "esperado" (tarefa não encontrada)
// de um erro inesperado (bug, falha de sistema).
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Middleware genérico de tratamento de erros.
// No Express, um middleware com 4 parâmetros (err, req, res, next)
// é reconhecido automaticamente como tratador de erros.
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.statusCode ? err.message : "Erro interno do servidor";

  res.status(statusCode).json({ error: message });
}

module.exports = { AppError, errorHandler };