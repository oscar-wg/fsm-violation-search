'use strict'

const express = require('express')
const { searchViolations } = require('./fsmSearch')
const { normalizeQuery } = require('./validate')

function sendJson (res, payload) {
  res.setHeader('Content-Type', 'application/json')
  res.send(JSON.stringify(payload))
}

function createApiApp (options = {}) {
  const app = express()
  const search = options.searchViolations || searchViolations

  app.disable('x-powered-by')

  app.get('/api/iJerky/jerkySearch', async (req, res) => {
    const parsed = normalizeQuery(req.query)
    if (!parsed.ok) {
      sendJson(res, {
        status: 'wrong request format.',
        result: null
      })
      return
    }

    try {
      const payload = await search(parsed.plateNumber, parsed.vin, parsed.category)
      sendJson(res, {
        status: payload.status,
        result: payload.result
      })
    } catch (error) {
      console.error('API search failed:', error)
      sendJson(res, {
        status: false,
        result: {
          plateNumber: parsed.plateNumber,
          vin: parsed.vin,
          category: parsed.category,
          crawlerStatus: false,
          msg: '查詢超時，請稍候重試。',
          guilty: null,
          jerkys: []
        }
      })
    }
  })

  app.use((req, res) => {
    sendJson(res.status(404), {
      status: 'wrong request format.',
      result: null
    })
  })

  return app
}

module.exports = {
  createApiApp
}
