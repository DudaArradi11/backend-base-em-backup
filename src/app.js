require('dotenv').config();

const express = require('express');
const cors = require('cors');

const routes = require('./routes');

const errorHandler =
  require('./middlewares/errorHandler');

const notFoundHandler =
  require('./middlewares/notFoundHandler');

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
  extended: true
}));

// Rota raiz obrigatória
app.get('/', (req, res) => {
  res.json({
    success: true,
    message:
      'API RESTful backend-base-em em execução.',
    database: process.env.DB_NAME,
    description:
      'API para gerenciamento de leituras ambientais.',
    routes: [
      'GET /api',
      'GET /api/health',
      'GET /api/leituras'
    ]
  });
});

// Rotas da API
app.use('/api', routes);

// Tratamento de rota inexistente
app.use(notFoundHandler);

// Tratamento centralizado de erros
app.use(errorHandler);

module.exports = app;