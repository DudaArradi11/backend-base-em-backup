const LeituraService =
  require('../services/LeituraService');

class LeituraController {
  async listar(req, res, next) {
    try {
      const result =
        await LeituraService.listar(
          req.query
        );

      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async buscarPorId(req, res, next) {
    try {
      const result =
        await LeituraService.buscarPorId(
          req.params.id
        );

      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async criar(req, res, next) {
    try {
      const result =
        await LeituraService.criar(
          req.body
        );

      res.status(201).json({
        success: true,
        message:
          'Leitura criada com sucesso.',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async atualizar(req, res, next) {
    try {
      const result =
        await LeituraService.atualizar(
          req.params.id,
          req.body
        );

      res.json({
        success: true,
        message:
          'Leitura atualizada com sucesso.',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async excluir(req, res, next) {
    try {
      await LeituraService.excluir(
        req.params.id
      );

      res.json({
        success: true,
        message:
          'Leitura removida com sucesso.'
      });
    } catch (error) {
      next(error);
    }
  }

  async excluirTodas(req, res, next) {
    try {
      await LeituraService.excluirTodas();

      res.json({
        success: true,
        message:
          'Todas as leituras foram removidas.'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports =
  new LeituraController();