'use strict'

const { createApiApp } = require('./server/api')

const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT) || 9002
const app = createApiApp()

const server = app.listen(port, host, () => {
  const address = server.address()
  console.log('iJerky API Server listening at %s:%s', address.address, address.port)
})
