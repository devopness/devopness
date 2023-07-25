import type { SdkModels } from '@devopness/sdk-js'

export const COOKIE_KEY = 'access_token'
export const COOKIE_REFRESH_KEY = 'refresh_token'

const cookies = [
  COOKIE_KEY,
  COOKIE_REFRESH_KEY,
]

const getExpireDate = (expiresDays: number | undefined) => {
  if (!expiresDays) return ''
  const DAY = 24 * 60 * 60 * 1000
  const date = new Date()

  date.setTime(date.getTime() + expiresDays * DAY)
  return date.toUTCString()
}

export const setCookie = (
  cookieName: string,
  cookieValue: string,
  expiresDays?: number
) => {
  document.cookie = `${cookieName}=${cookieValue}; expires=${getExpireDate(
    expiresDays
  )}; path=/`
}

export const getCookie = (cookieName: string) => {
  const cookieParameterName = `${cookieName}=`
  const cookieList = document.cookie.split(';')

  for (let count = 0; count < cookieList.length; count++) {
    let cookie = cookieList[count]

    while (cookie.charAt(0) === ' ') {
      cookie = cookie.substring(1)
    }

    if (cookie.indexOf(cookieParameterName) === 0) {
      return cookie.substring(cookieParameterName.length, cookie.length)
    }
  }

  return ''
}

export const hasAccessCookie = () => {
  return getCookie(COOKIE_KEY)
}

export const hasRefreshCookie = () => {
  return getCookie(COOKIE_REFRESH_KEY)
}

export const deleteCookies = () => {
  cookies.map((name) => {
    document.cookie = `${name}=; Max-Age=-99999999; path=/`
  })
}

export const cookieHandler = (response: SdkModels.UserRefreshTokenResponse) => {
  setCookie(COOKIE_KEY, response.access_token)
  setCookie(COOKIE_REFRESH_KEY, response.refresh_token)
}
