import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async () => devopnessApi.users.getUserUrls()

export const useUserUrls = (options: SWRConfiguration = {}) => {
  const { data, error, isValidating, mutate } = useSWR<
    ApiResponse<SdkModels.UserUrl>
  >(`users/urls`, fetcher, options)

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    userUrls: data?.data,
    isValidating,
    mutate,
  }
}
