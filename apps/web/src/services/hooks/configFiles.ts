import { useCallback } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration, SWRResponse } from 'swr'

import devopnessApi from '../devopness/api'

export type UseConfigFilesReturn = SWRResponse<
  ApiResponse<SdkModels.Variable[]>
> & {
  isLoading: boolean
  isError: boolean
  remove(configFileId: number): Promise<ApiResponse<void>>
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

function useConfigFiles(
  id: string | undefined,
  pagination: number | null,
  options: SWRConfiguration = {}
): UseConfigFilesReturn {
  const { data, error, isValidating, mutate } = useSWR(
    id && pagination ? [`variables-${pagination}`, id, pagination] : undefined,
    fetcher,
    options
  )
  const remove = useCallback(
    (configFileId: number): Promise<ApiResponse<void>> => {
      return devopnessApi.variables.deleteVariable(configFileId)
    },
    [mutate]
  )

  return {
    data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    remove,
    mutate,
  }
}

export default useConfigFiles
