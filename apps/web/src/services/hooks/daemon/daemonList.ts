import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number, page: number | undefined) =>
  devopnessApi.environments.daemons.listEnvironmentDaemons(environmentId, page)

export const useDaemonList = (
  environmentId: number,
  page?: number | undefined,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.DaemonRelation[]>
  >(
    [
      environmentId,
      page,
      `environments/${environmentId}/daemons/${
        page ? `?page=${page}` : undefined
      }`,
    ],
    fetcher,
    options
  )

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    daemonList: data?.data,
    pageCount: data?.pageCount,
  }
}
