import { useState } from 'react'
import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = async ([
  teamId,
]: [
  number,
  string?,
]) => devopnessApi.teams.getTeam(teamId)

export const useTeam = (teamId?: number, options: SWRConfiguration = {}) => {
  const [
    isRemoving,
    setIsRemoving,
  ] = useState(false)
  const [
    isUpdating,
    setIsUpdating,
  ] = useState(false)
  const { notifyError } = useNotifications()
  const { data, error, isValidating, mutate } = useSWR<
    ApiResponse<SdkModels.Team>
  >(
    teamId
      ? [
          teamId,
          `teams/${teamId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    teamId: number,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: Error) => void
  ) => {
    try {
      setIsRemoving(true)
      const response = await devopnessApi.teams.deleteTeam(teamId)

      setIsRemoving(false)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      const error = err as SdkExceptions.ApiError<unknown>

      notifyError(error.message)
      setIsRemoving(false)

      callbackError && callbackError(error)
    }
  }

  const update = async (
    teamId: number,
    data: SdkModels.TeamUpdate,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError: (error: Error) => void
  ) => {
    setIsUpdating(true)

    try {
      const response = await devopnessApi.teams.updateTeam(teamId, data)

      setIsRemoving(true)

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
    team: data?.data,
    isRemoving,
    isUpdating,
    isValidating,
    mutate,
    remove,
    update,
  }
}
