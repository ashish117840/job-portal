function parsePositiveInt(value) {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

function normalizeApplicantName(name) {
  return String(name).trim().toLowerCase().replace(/\s+/g, " ");
}

module.exports = {
  parsePositiveInt,
  normalizeApplicantName
};
