import { ApiResponse, SdkModels, SdkExceptions } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.teams.listEnvironmentTeams(environmentId, page)

const useTeamsByEnvironment = (
  environmentId?: number,
  page: number | null = null,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating, mutate } = useSWR<
    ApiResponse<SdkModels.TeamRelation[]>,
    SdkExceptions.ApiError<SdkModels.TeamRelation>
  >(
    page && environmentId
      ? [environmentId, page, `/teams/?page=${page}`]
      : null,
    fetcher,
    options
  )

  return {
    data: data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    mutate,
  }
}

export default useTeamsByEnvironment
