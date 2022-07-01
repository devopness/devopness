import { useState } from 'react'
import useSWR, { SWRConfiguration } from 'swr'
import { ApiResponse } from '@devopness/sdk-js'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number) =>
  devopnessApi.environments.getEnvironment(environmentId)

const useEnvironment = (
  environmentId?: string,
  options: SWRConfiguration = {}
) => {
  const [isUpdating, setIsUpdating] = useState(false)

  const { data, error, isValidating, mutate } = useSWR(
    environmentId && [environmentId, `environment/${environmentId}`],
    fetcher,
    options
  )

  const modify = {
    update: async (
      environmentId: number,
      data: any,
      callback: (response: ApiResponse<void>) => void
    ) => {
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
    data: data?.data,
    isLoading: !error && !data,
    isError: error,
    modify,
    mutate,
  }
}

export default useEnvironment
