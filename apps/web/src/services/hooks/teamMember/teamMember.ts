import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (teamId: number, teamMemberId: number) =>
  devopnessApi.teams.members.getTeamMember(teamId, teamMemberId)

export const useTeamMember = (
  teamId: number,
  teamMemberId: number,
  options: SWRConfiguration = {}
) => {
  const [isRemoving, setIsRemoving] = useState(false)

  const { data, error } = useSWR<ApiResponse<SdkModels.Member>>(
    teamId && teamMemberId
      ? [teamId, teamMemberId, `teams/${teamId}/member/${teamMemberId}`]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    teamId: number,
    teamMemberId: number,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError: (error: Error) => void
  ) => {
    setIsRemoving(true)

    try {
      const response = await devopnessApi.teams.members.deleteTeamMember(
        teamId,
        teamMemberId
      )

      setIsRemoving(true)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      setIsRemoving(true)

      return callbackError(err as Error)
    }
  }

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    teamMember: data?.data,
    isRemoving,
    remove,
  }
}
