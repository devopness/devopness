import { useCallback } from 'react'

import { ApiResponse, SdkModels, SdkExceptions } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.teamMemberships.listEnvironmentTeamMemberships(
    environmentId,
    page
  )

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

  const unlinkTeam = useCallback(
    async (
      data: { environmentId: number; teamId: number },
      callbackSuccess: (response: ApiResponse<void>) => void,
      callbackError: (error: Error) => void
    ) => {
      handleApiMutate<
        ApiResponse<void>,
        SdkExceptions.ApiError<SdkModels.TeamRelation>
      >(
        () =>
          devopnessApi.environments.teams.unlinkTeamFromEnvironment(
            data.environmentId,
            data.teamId
          ),
        callbackSuccess,
        callbackError
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mutate]
  )
  const linkTeam = useCallback(
    async (
      data: { environmentId: number; teamId: number; roleId: number },
      callbackSuccess: (response: ApiResponse<void>) => void,
      callbackError: (error: Error) => void
    ) => {
      handleApiMutate<
        ApiResponse<void>,
        SdkExceptions.ApiError<SdkModels.TeamRelation>
      >(
        () =>
          devopnessApi.environments.teams.linkTeamToEnvironment(
            data.environmentId,
            data.teamId,
            { role_id: data.roleId }
          ),
        callbackSuccess,
        callbackError
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mutate]
  )

  return {
    data: data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    unlinkTeam,
    linkTeam,
    mutate,
  }
}

export default useTeamsByEnvironment
