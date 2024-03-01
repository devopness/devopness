import { useCallback } from 'react'

import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (_key: string, environmentId: number, page?: number) =>
  devopnessApi.environments.teamMemberships.listEnvironmentTeamMemberships(
    environmentId,
    page
  )

type UseTeamMembershipsProps = {
  environmentId?: number
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useTeamMemberships(props?: UseTeamMembershipsProps) {
  const { environmentId, page, options = {} } = props ?? {}
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(environmentId), [
      `/environments/${environmentId}/team-memberships?page=${page}`,
      environmentId,
      page,
    ]),
    fetcher,
    options
  )

  const linkTeam = useCallback(
    async (
      data: { environmentId: number; teamId: number; roleId: number },
      callbackSuccess?: (
        response: Awaited<
          ReturnType<
            typeof devopnessApi.environments.teams.linkTeamToEnvironment
          >
        >
      ) => void,
      callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
    ) => {
      apiMutate(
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
    [
      mutate,
    ]
  )

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
    linkTeam,
    isLinking: isMutating,
    mutate,
  }
}

export default useTeamMemberships
export { useTeamMemberships }
