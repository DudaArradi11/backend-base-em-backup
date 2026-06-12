const ApiError = require('../utils/ApiError');
const parseNumber = require('../utils/parseNumber');

class LeituraRequestDTO {
  constructor(data) {
    this.station_id = data.station_id?.trim();

    this.timestamp = data.timestamp;

    this.temperature_c = parseNumber(
      data.temperature_c
    );

    this.humidity_pct = parseNumber(
      data.humidity_pct
    );
  }

  validate() {
    if (!this.station_id) {
      throw new ApiError(
        'station_id é obrigatório.',
        400
      );
    }

    if (!this.timestamp) {
      throw new ApiError(
        'timestamp é obrigatório.',
        400
      );
    }

    const date = new Date(this.timestamp);

    if (isNaN(date.getTime())) {
      throw new ApiError(
        'timestamp inválido.',
        400
      );
    }

    if (
      this.temperature_c === null ||
      this.temperature_c === undefined
    ) {
      throw new ApiError(
        'temperature_c é obrigatório.',
        400
      );
    }

    if (
      this.humidity_pct === null ||
      this.humidity_pct === undefined
    ) {
      throw new ApiError(
        'humidity_pct é obrigatório.',
        400
      );
    }

    if (
      this.humidity_pct < 0 ||
      this.humidity_pct > 100
    ) {
      throw new ApiError(
        'humidity_pct deve estar entre 0 e 100.',
        400
      );
    }
  }

  toObject() {
    return {
      station_id: this.station_id,
      timestamp: this.timestamp,
      temperature_c: this.temperature_c,
      humidity_pct: this.humidity_pct
    };
  }
}

module.exports = LeituraRequestDTO;