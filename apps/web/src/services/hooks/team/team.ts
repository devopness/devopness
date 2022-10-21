import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (teamId: number) => devopnessApi.teams.getTeam(teamId)

export const useTeam = (teamId: number, options: SWRConfiguration = {}) => {
  const { data, error } = useSWR<ApiResponse<SdkModels.Team>>(
    teamId ? [teamId, `teams/${teamId}`] : undefined,
    fetcher,
    options
  )

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    team: data?.data,
  }
}
