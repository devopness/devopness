import { useState } from 'react'

import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async () => devopnessApi.users.getUserMe()

export const useUser = (options: SWRConfiguration = {}) => {
  const [
    isUpdating,
    setIsUpdating,
  ] = useState(false)

  const { data, error, isValidating } = useSWR<ApiResponse<SdkModels.User>>(
    `users/current`,
    fetcher,
    options
  )

  const update = async (
    userId: string,
    userData: SdkModels.UserUpdate,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError: (error: Error) => void
  ) => {
    setIsUpdating(true)

    try {
      const response = await devopnessApi.users.updateUser(userId, userData)

      setIsUpdating(false)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      setIsUpdating(false)

      return callbackError(err as Error)
    }
  }

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    user: data?.data,
    isValidating,
    isUpdating,
    update,
  }
}
