'use strict'

const { describe, it, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { createApiApp } = require('../server/api')
const { normalizeQuery } = require('../server/validate')

describe('normalizeQuery', () => {
  it('rejects missing fields', () => {
    assert.equal(normalizeQuery({ plate_number: 'AB1234' }).ok, false)
  })

  it('accepts the existing query contract', () => {
    assert.deepEqual(normalizeQuery({
      plate_number: ' AB1234 ',
      vin: '1234',
      category: 'L'
    }), {
      ok: true,
      plateNumber: 'AB1234',
      vin: '1234',
      category: 'L'
    })
  })
})

describe('GET /api/iJerky/jerkySearch', () => {
  let server
  let baseUrl

  before(async () => {
    const app = createApiApp({
      searchViolations: async (plateNumber, vin, category) => ({
        status: true,
        result: {
          plateNumber,
          vin,
          category,
          crawlerStatus: true,
          msg: '沒有違例紀錄',
          guilty: false,
          jerkys: []
        }
      })
    })

    await new Promise((resolve) => {
      server = app.listen(0, '127.0.0.1', resolve)
    })
    const address = server.address()
    baseUrl = `http://127.0.0.1:${address.port}`
  })

  after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve())
    })
  })

  it('returns the original wrong-format payload', async () => {
    const response = await fetch(`${baseUrl}/api/iJerky/jerkySearch?plate_number=AB1234`)
    const body = await response.json()
    assert.equal(response.status, 200)
    assert.deepEqual(body, {
      status: 'wrong request format.',
      result: null
    })
  })

  it('returns the existing success envelope', async () => {
    const response = await fetch(`${baseUrl}/api/iJerky/jerkySearch?plate_number=AB1234&vin=1234&category=L`)
    const body = await response.json()
    assert.equal(response.status, 200)
    assert.equal(body.status, true)
    assert.equal(body.result.plateNumber, 'AB1234')
    assert.equal(body.result.vin, '1234')
    assert.equal(body.result.category, 'L')
    assert.equal(body.result.guilty, false)
    assert.deepEqual(body.result.jerkys, [])
  })
})
