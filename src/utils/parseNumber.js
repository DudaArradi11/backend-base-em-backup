function parseNumber(value) {
  if (value === null || value === undefined) {
    return null;
  }

  const parsed = Number(
    String(value)
      .trim()
      .replace(',', '.')
  );

  return Number.isNaN(parsed)
    ? null
    : parsed;
}

module.exports = parseNumber;