export function getCookie (name) {
  const pattern = new RegExp('(^| )' + name + '=([^;]*)(;|$)')
  const match = document.cookie.match(pattern)
  if (match) {
    return decodeURIComponent(match[2])
  }
  return null
}

export function setCookie (cName, value, expiredays) {
  const exdate = new Date()
  exdate.setDate(exdate.getDate() + expiredays)
  document.cookie = cName + '=' + encodeURIComponent(value) + ((expiredays === null) ? '' : ';expires=' + exdate.toGMTString())
}

export function delCookie (name) {
  const exp = new Date()
  exp.setTime(exp.getTime() - 1)
  const cval = getCookie(name)
  if (cval !== null) {
    document.cookie = name + '=' + encodeURIComponent(cval) + ';expires=' + exp.toGMTString()
  }
}
