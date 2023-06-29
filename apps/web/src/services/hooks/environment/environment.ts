import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number) =>
  devopnessApi.environments.getEnvironment(environmentId)

export const useEnvironment = (
  environmentId: number,
  options: SWRConfiguration = {}
) => {
  const { data, error, mutate } = useSWR<ApiResponse<SdkModels.Environment>>(
    environmentId
      ? [environmentId, `environments/${environmentId}`]
      : undefined,
    fetcher,
    options
  )

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    environment: data?.data,
    mutate,
  }
}
