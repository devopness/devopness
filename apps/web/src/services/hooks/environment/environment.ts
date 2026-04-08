import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = async ([
  environmentId,
]: [
  number,
  string?,
]) => devopnessApi.environments.getEnvironment(environmentId)

export const useEnvironment = (
  environmentId: number,
  options: SWRConfiguration = {}
) => {
  const { data, error, mutate } = useSWR<ApiResponse<SdkModels.Environment>>(
    environmentId
      ? [
          environmentId,
          `environments/${environmentId}`,
        ]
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
