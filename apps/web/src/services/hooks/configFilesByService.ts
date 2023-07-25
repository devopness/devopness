import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration, SWRResponse } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

export type UseConfigFilesReturn = SWRResponse<
  ApiResponse<SdkModels.Variable[]>
> & {
  isLoading: boolean
  isError: boolean
}

const fetcher = async (key: string, serviceId: string, currentPage: number) => {
  const response = await devopnessApi.services.variables.listServiceVariables(
    parseInt(serviceId),
    currentPage
  )
  return response
}

function useConfigFilesByService(
  id: string | undefined,
  pagination: number | null,
  options: SWRConfiguration = {}
): UseConfigFilesReturn {
  const { data, error, isValidating, mutate } = useSWR(
    id && pagination
      ? [
          `services/${id}/variables?page=${pagination}`,
          id,
          pagination,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    mutate,
  }
}

export default useConfigFilesByService
