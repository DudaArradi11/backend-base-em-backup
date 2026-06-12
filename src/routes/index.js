const express = require('express');

const router = express.Router();

const leituraRoutes =
  require('./leituraRoutes');

router.get('/', (req, res) => {
  res.json({
    success: true,
    message:
      'API backend-base-em em execução.',
    banco: 'db_em',
    rotas: [
      'GET /',
      'GET /api',
      'GET /api/health',
      'GET /api/leituras',
      'GET /api/leituras/:id',
      'POST /api/leituras',
      'PUT /api/leituras/:id',
      'DELETE /api/leituras/:id',
      'DELETE /api/leituras'
    ]
  });
});

router.get('/health', (req, res) => {
  res.json({
    status: 'ok'
  });
});

router.use(
  '/leituras',
  leituraRoutes
);

module.exports = router;