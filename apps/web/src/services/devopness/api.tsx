import { DevopnessApiClient, SdkExceptions } from '@devopness/sdk-js'
import type { AxiosError } from 'axios'

const BASE_URL =
  import.meta.env.VITE_DEVOPNESS_URL_API ?? 'https://dev-api.devopness.com'

const devopnessApi = new DevopnessApiClient({
  baseURL: BASE_URL,
})

const UNAUTHENTICATED_STATUS_CODE = 401

/**
 * TODO: This behavior should be fixed with a better default callback on SDK
 * remove this custom onTokenExpired callback after DVN-15036 is completed
 * @see {@link https://devopness.atlassian.net/browse/DVN-15036 | DVN-15036}
 */
devopnessApi.onTokenExpired = () => {
  throw new SdkExceptions.ApiError({
    status: UNAUTHENTICATED_STATUS_CODE,
  } as AxiosError)
}

export { BASE_URL }
export default devopnessApi
