import { SWRConfiguration } from 'swr'
import {
  hasRefreshCookie,
  deleteCookies,
  cookieHandler,
  getCookie,
  setCookie,
  COOKIE_REFRESH_KEY,
} from 'src/helpers/cookie'
import { users } from 'src/services/devopness'
import { SdkModels } from '@devopness/sdk-js'

const refreshHandler = async () => {
  const options: SdkModels.UserRefreshTokenCreate = {
    refresh_token: getCookie(COOKIE_REFRESH_KEY),
  }
  const promise = await users.newRefreshToken(options)

  return promise
}

type setNewApiAccessToken = (newApiAccessToken: string) => void

type UseGlobalConfig = (setNewApiAccessToken: setNewApiAccessToken) => SWRConfiguration

export const useGlobalConfig: UseGlobalConfig = (setNewApiAccessToken) => {
  return {
    onErrorRetry: (error: any, key: any, config: any, revalidate: any, { retryCount }: any) => {
      if (error.status === 404) return
      const isRefreshingToken = !!getCookie('is_refreshing_token')
      if (error.status === 401 && isRefreshingToken) return

      if (retryCount >= 20) return

      setTimeout(() => revalidate({ retryCount }), 1000)
    },
    use: [(useSWRNext) => {
      return (key: any, fetcher: any, config: any) => {
        const accessToken = getCookie('access_token')
        setNewApiAccessToken(accessToken)

        const swr = useSWRNext(key, fetcher, config)
        return swr
      }
    }],
    onError: ({ status }: any) => {
      const isUnauthenticated = status === 401

      if (isUnauthenticated && !getCookie('is_refreshing_token')) {
        if (!hasRefreshCookie()) deleteCookies()
        setCookie('is_refreshing_token', 'true')
        refreshHandler().then(({ data }) => {
          cookieHandler(data)
          setCookie('is_refreshing_token', '')
        })
      }
    }

  }
}

export default useGlobalConfig
