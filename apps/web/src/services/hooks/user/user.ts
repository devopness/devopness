import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = async () => devopnessApi.users.getUserMe()

export const useUser = (
  options: SWRConfiguration = {},
  shouldFetch: boolean = true
) => {
  const { data, error, isValidating } = useSWR<ApiResponse<SdkModels.UserMe>>(
    handleFetchSWR(shouldFetch, 'users/current'),
    fetcher,
    options
  )

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    user: data?.data,
    isValidating,
  }
}
