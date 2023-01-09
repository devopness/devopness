import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (teamId: number) => devopnessApi.teams.getTeam(teamId)

export const useTeam = (teamId: number, options: SWRConfiguration = {}) => {
  const [isRemoving, setIsRemoving] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const { data, error, isValidating, mutate } = useSWR<
    ApiResponse<SdkModels.Team>
  >(teamId ? [teamId, `teams/${teamId}`] : undefined, fetcher, options)

  const remove = async (
    teamId: number,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError: (error: Error) => void
  ) => {
    setIsRemoving(true)

    try {
      const response = await devopnessApi.teams.deleteTeam(teamId)

      setIsRemoving(true)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      setIsRemoving(true)

      return callbackError(err as Error)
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
