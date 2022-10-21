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
  const { data, error } = useSWR<ApiResponse<SdkModels.Member>>(
    teamId && teamMemberId
      ? [teamId, teamMemberId, `teams/${teamId}/member/${teamMemberId}`]
      : undefined,
    fetcher,
    options
  )

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    teamMember: data?.data,
  }
}
