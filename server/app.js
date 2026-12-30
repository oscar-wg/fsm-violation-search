'use strict'

const fs = require('fs')
const path = require('path')
const express = require('express')

const app = express()
const distDir = path.resolve(__dirname, '../dist')
const nestedDistDir = path.resolve(distDir, 'iJerky')
const indexCandidates = [
  path.join(nestedDistDir, 'index.html'),
  path.join(distDir, 'index.html')
]

function resolveIndexHtml () {
  return indexCandidates.find((file) => fs.existsSync(file))
}

app.disable('x-powered-by')

// Keep local production preview compatible with the nginx /api/iJerky proxy.
app.use('/api/iJerky', async (req, res) => {
  const target = `http://127.0.0.1:9002${req.originalUrl}`
  try {
    const response = await fetch(target)
    const body = await response.text()
    res.status(response.status)
    res.setHeader('Content-Type', response.headers.get('content-type') || 'application/json')
    res.send(body)
  } catch (error) {
    console.error('API proxy failed:', error)
    res.status(502).json({
      status: false,
      result: {
        crawlerStatus: false,
        msg: '查詢超時，請稍候重試。',
        guilty: null,
        jerkys: []
      }
    })
  }
})

app.use('/iJerky', express.static(nestedDistDir))
app.use(express.static(distDir))

app.get(['/', '/iJerky', '/iJerky/', '/iJerky/*'], (req, res) => {
  const indexHtml = resolveIndexHtml()
  if (!indexHtml) {
    res.status(503).send('Build output not found. Run npm run build first.')
    return
  }
  res.sendFile(indexHtml)
})

const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT) || 9001

app.listen(port, host, () => {
  console.log('iJerky static server listening at %s:%s', host, port)
})
