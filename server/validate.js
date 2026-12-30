'use strict'

function normalizeQuery (query) {
  if (!query || !('plate_number' in query) || !('vin' in query) || !('category' in query)) {
    return { ok: false }
  }

  const plateNumber = String(query.plate_number).trim()
  const vin = String(query.vin).trim()
  const category = String(query.category).trim()

  if (!plateNumber || !vin || !category) {
    return { ok: false }
  }

  return {
    ok: true,
    plateNumber,
    vin,
    category
  }
}

module.exports = {
  normalizeQuery
}
