import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async () => devopnessApi.users.getUserMe()
function useProfile(options: SWRConfiguration = {}) {
  const { data, error } = useSWR<ApiResponse<SdkModels.User>>(
    `profile`,
    fetcher,
    options
  )

  return {
    profile: data?.data,
    isLoading: !error && !data,
    isError: error,
  }
}

export default useProfile
