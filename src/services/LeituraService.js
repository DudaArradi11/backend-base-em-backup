const ApiError = require('../utils/ApiError');
const LeituraRepository = require('../repositories/LeituraRepository');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');
const LeituraResponseDTO = require('../dtos/LeituraResponseDTO');

class LeituraService {
  async listar(query) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 20;

    const offset = (page - 1) * limit;

    const result =
      await LeituraRepository.findAll(
        {
          station_id: query.station_id,
          data_inicio: query.data_inicio,
          data_fim: query.data_fim
        },
        offset,
        limit
      );

    return {
      data: LeituraResponseDTO.fromList(
        result.rows
      ),
      meta: {
        total: result.count,
        page,
        limit,
        totalPages: Math.ceil(
          result.count / limit
        )
      }
    };
  }

  async buscarPorId(id) {
    const leitura =
      await LeituraRepository.findById(id);

    if (!leitura) {
      throw new ApiError(
        'Leitura não encontrada.',
        404
      );
    }

    return LeituraResponseDTO.fromEntity(
      leitura
    );
  }

  async criar(body) {
    const dto =
      new LeituraRequestDTO(body);

    dto.validate();

    const leitura =
      await LeituraRepository.create(
        dto.toObject()
      );

    return LeituraResponseDTO.fromEntity(
      leitura
    );
  }

  async atualizar(id, body) {
    const dto =
      new LeituraRequestDTO(body);

    dto.validate();

    const leitura =
      await LeituraRepository.update(
        id,
        dto.toObject()
      );

    if (!leitura) {
      throw new ApiError(
        'Leitura não encontrada.',
        404
      );
    }

    return LeituraResponseDTO.fromEntity(
      leitura
    );
  }

  async excluir(id) {
    const deleted =
      await LeituraRepository.delete(id);

    if (!deleted) {
      throw new ApiError(
        'Leitura não encontrada.',
        404
      );
    }
  }

  async excluirTodas() {
    await LeituraRepository.deleteAll();
  }

  async importarEmLote(dados) {
    return LeituraRepository.bulkCreate(
      dados
    );
  }
}

module.exports = new LeituraService();