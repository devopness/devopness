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

const fetcher = async (
  key: string,
  applicationId: string,
  currentPage: number
) => {
  const response = await devopnessApi.applications.listApplicationVariables(
    parseInt(applicationId),
    currentPage
  )
  return response
}

function useConfigFilesByApplication(
  id: string | undefined,
  pagination: number | null,
  options: SWRConfiguration = {}
): UseConfigFilesReturn {
  const { data, error, isValidating, mutate } = useSWR(
    id && pagination
      ? [
          `variables-${pagination}`,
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

export default useConfigFilesByApplication
