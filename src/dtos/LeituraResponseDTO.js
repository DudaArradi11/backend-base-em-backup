class LeituraResponseDTO {
  static fromEntity(entity) {
    return {
      id: entity.id,
      station_id: entity.station_id,
      timestamp: entity.timestamp,
      temperature_c: entity.temperature_c,
      humidity_pct: entity.humidity_pct
    };
  }

  static fromList(items) {
    return items.map(item =>
      LeituraResponseDTO.fromEntity(item)
    );
  }
}

module.exports = LeituraResponseDTO;