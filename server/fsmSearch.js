'use strict'

const cheerio = require('cheerio')
const { CookieJar } = require('tough-cookie')

const FSM_ORIGIN = 'https://www.fsm.gov.mo'
const PAGE1 = `${FSM_ORIGIN}/webticket/tq_c.aspx`
const PAGE3 = `${FSM_ORIGIN}/webticket/Webform2.aspx`
const PAGE4 = `${FSM_ORIGIN}/webticket/Webform3.aspx`
const REQUEST_TIMEOUT_MS = 20000
const MAX_GET_REDIRECTS = 5
const USER_AGENT = 'Mozilla/5.0 (compatible; iJerky/1.1; +https://github.com/oscar-wg/fsm-violation-search)'

function createResult (plateNumber, vin, category) {
  return {
    plateNumber,
    vin,
    category,
    crawlerStatus: true,
    msg: '',
    guilty: null,
    jerkys: []
  }
}

function failResult (result, msg) {
  result.crawlerStatus = false
  result.msg = msg
  return result
}

function resolveUrl (location, baseUrl) {
  return new URL(location, baseUrl).toString()
}

async function storeCookies (jar, url, response) {
  const setCookies = typeof response.headers.getSetCookie === 'function'
    ? response.headers.getSetCookie()
    : []
  for (const cookie of setCookies) {
    await jar.setCookie(cookie, url)
  }
}

async function requestPage (jar, url, options = {}) {
  const {
    method = 'GET',
    headers = {},
    form,
    followRedirects = method === 'GET',
    timeout = REQUEST_TIMEOUT_MS
  } = options

  let currentUrl = url
  let currentMethod = method
  let currentForm = form
  let redirects = 0

  for (;;) {
    const cookieHeader = await jar.getCookieString(currentUrl)
    const requestHeaders = {
      'User-Agent': USER_AGENT,
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      ...headers
    }
    if (cookieHeader) {
      requestHeaders.Cookie = cookieHeader
    }

    const fetchOptions = {
      method: currentMethod,
      headers: requestHeaders,
      redirect: 'manual',
      signal: AbortSignal.timeout(timeout)
    }

    if (currentForm) {
      requestHeaders['Content-Type'] = 'application/x-www-form-urlencoded'
      fetchOptions.body = new URLSearchParams(currentForm).toString()
    }

    const response = await fetch(currentUrl, fetchOptions)
    await storeCookies(jar, currentUrl, response)

    const statusCode = response.status
    const location = response.headers.get('location')
    const isRedirect = statusCode >= 300 && statusCode < 400 && location

    if (followRedirects && isRedirect) {
      redirects += 1
      if (redirects > MAX_GET_REDIRECTS) {
        throw new Error('Too many redirects')
      }
      currentUrl = resolveUrl(location, currentUrl)
      currentMethod = 'GET'
      currentForm = undefined
      continue
    }

    const body = await response.text()
    return {
      statusCode,
      location: location ? resolveUrl(location, currentUrl) : '',
      body,
      $: cheerio.load(body)
    }
  }
}

function readFormState ($, result) {
  const viewState = $('input#__VIEWSTATE').val()
  const eventValidation = $('input#__EVENTVALIDATION').val()
  if (!viewState || !eventValidation) {
    console.error('FSM form state missing')
    failResult(result, '查詢超時，請稍候重試。')
    return null
  }
  return { viewState, eventValidation }
}

function parseJerkyTable ($, key, result) {
  const table = $(key)
  if (table.length === 0) {
    return
  }

  const rows = table.find('tr')
  for (let i = 2; i < rows.length; i++) {
    const cells = $(rows[i]).find('td')
    const detailHtml = $(cells[2]).html() || ''
    const detail = detailHtml.split('<br>')

    $(cells[2]).html(detail[0] || '')
    const penaltyClause = $(cells[2]).text()
    $(cells[2]).html(detail[1] || '')
    const penaltyClauseDetail = $(cells[2]).text()
    $(cells[2]).html(detail[2] || '')
    const place = $(cells[2]).text().replace('地點: ', '')
    const datetimeText = $(cells[1]).text()

    result.jerkys.push({
      datetime: datetimeText.substring(0, 16),
      accusation_no: datetimeText.substring(16, 100),
      penalty_clause: penaltyClause,
      penalty_clause_detail: penaltyClauseDetail,
      place,
      fine: ($(cells[3]).text() || '').substring(1, 100),
      type: key.split('#').pop()
    })
  }
}

async function searchViolations (plateNumber, vin, category) {
  const result = createResult(plateNumber, vin, category)
  const jar = new CookieJar()
  const page2 = `${FSM_ORIGIN}/webticket/Webform1.aspx?carClass=${encodeURIComponent(category)}&Lang=C`

  const finish = (status) => ({ status, result })

  try {
    await requestPage(jar, PAGE1, {
      headers: {
        Origin: FSM_ORIGIN,
        Referer: `${FSM_ORIGIN}/webticket/menu_c.aspx`
      }
    })

    const plateFormPage = await requestPage(jar, page2, {
      headers: { Referer: PAGE1 }
    })
    const plateFormState = readFormState(plateFormPage.$, result)
    if (!plateFormState) {
      return finish(true)
    }

    const plateSubmit = await requestPage(jar, page2, {
      method: 'POST',
      followRedirects: false,
      headers: { Referer: page2 },
      form: {
        __VIEWSTATE: plateFormState.viewState,
        __EVENTVALIDATION: plateFormState.eventValidation,
        resW: '1680',
        resH: '1050',
        Calculator: plateNumber,
        btnOk: '確  定',
        Textbox1: ''
      }
    })

    if (plateSubmit.statusCode === 200) {
      failResult(result, '輸入的車牌編號沒有登記')
      return finish(true)
    }
    if (plateSubmit.statusCode !== 302) {
      console.error('Unexpected plate submit status:', plateSubmit.statusCode)
      failResult(result, '查詢超時，請稍候重試。')
      return finish(false)
    }

    const detailPage = await requestPage(jar, PAGE3, {
      headers: { Referer: page2 }
    })
    const detailFormState = readFormState(detailPage.$, result)
    if (!detailFormState) {
      return finish(true)
    }

    await requestPage(jar, PAGE3, {
      method: 'POST',
      followRedirects: false,
      headers: { Referer: PAGE3 },
      form: {
        __VIEWSTATE: detailFormState.viewState,
        __EVENTVALIDATION: detailFormState.eventValidation,
        btDetail: '違例詳情'
      }
    })

    const vinFormPage = await requestPage(jar, PAGE4, {
      headers: { Referer: PAGE3 }
    })
    const vinFormState = readFormState(vinFormPage.$, result)
    if (!vinFormState) {
      return finish(true)
    }

    const vinSubmit = await requestPage(jar, PAGE4, {
      method: 'POST',
      followRedirects: false,
      headers: { Referer: PAGE4 },
      form: {
        __VIEWSTATE: vinFormState.viewState,
        __EVENTVALIDATION: vinFormState.eventValidation,
        Calculator: vin,
        btQuery: '確 定',
        Textbox1: ''
      }
    })

    if (vinSubmit.statusCode === 200) {
      failResult(result, `輸入的車身編號 ${vin} 不正確`)
      return finish(true)
    }
    if (vinSubmit.statusCode !== 302 || !vinSubmit.location) {
      console.error('Unexpected VIN submit status:', vinSubmit.statusCode)
      failResult(result, '查詢超時，請稍候重試。')
      return finish(false)
    }

    const resultPage = await requestPage(jar, vinSubmit.location, {
      headers: { Referer: PAGE4 }
    })

    if (resultPage.$('#lbMsgText').length > 0) {
      failResult(result, resultPage.$('#lbMsgText').text())
      return finish(true)
    }

    parseJerkyTable(resultPage.$, 'table#taResultDriving', result)
    parseJerkyTable(resultPage.$, 'table#taResultParking', result)

    if (result.jerkys.length === 0) {
      result.guilty = false
      result.msg = '沒有違例紀錄'
    } else {
      result.guilty = true
      result.msg = '有違例紀錄'
    }
    return finish(true)
  } catch (error) {
    console.error('FSM search failed:', error)
    failResult(result, '查詢超時，請稍候重試。')
    return finish(false)
  }
}

module.exports = {
  searchViolations,
  parseJerkyTable,
  createResult
}
