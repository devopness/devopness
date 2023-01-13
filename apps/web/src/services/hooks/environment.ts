import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration, SWRResponse } from 'swr'

import devopnessApi from 'src/services/devopness/api'

type Modify = {
  update: (
    environmentId: number,
    data: any,
    callback: (response: ApiResponse<void>) => any
  ) => any
}
export type UseConfigFilesReturn = SWRResponse<SdkModels.Environment> & {
  isLoading: boolean
  isError: Error
  isUpdating: boolean
  modify: Modify
}

const fetcher = async (environmentId: number) =>
  devopnessApi.environments.getEnvironment(environmentId)

const useEnvironment = (
  environmentId?: number,
  options: SWRConfiguration = {}
): UseConfigFilesReturn => {
  const [isUpdating, setIsUpdating] = useState(false)
  const useSWRKey = environmentId
    ? [environmentId, `environment/${environmentId}`]
    : undefined
  const { data, error, isValidating, mutate } = useSWR(
    useSWRKey,
    fetcher,
    options
  )

  const modify: Modify = {
    update: async (environmentId, data, callback) => {
      try {
        setIsUpdating(true)
        const response = await devopnessApi.environments.updateEnvironment(
          environmentId,
          data
        )
        setIsUpdating(false)
        return callback(response)
      } catch (error) {
        setIsUpdating(false)
        throw error
      }
    },
  }

  return {
    isValidating,
    isUpdating,
    data: data?.data as SdkModels.Environment,
    isLoading: !error && !data,
    isError: error,
    modify,
    mutate,
  }
}

export default useEnvironment
