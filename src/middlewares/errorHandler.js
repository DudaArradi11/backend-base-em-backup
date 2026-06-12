const ApiError = require('../utils/ApiError');

function errorHandler(error, req, res, next) {
  console.error(error);

  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Erro interno do servidor.'
  });
}

module.exports = errorHandler;