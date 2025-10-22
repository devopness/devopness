import { useCallback } from 'react'

import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (environmentId: number, page?: number, perPage?: number) =>
  devopnessApi.environments.teamMemberships.listEnvironmentTeamMemberships(
    environmentId,
    page,
    perPage
  )

type UseTeamMembershipsProps = {
  environmentId?: number
  page?: number | null
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useTeamMemberships(props?: UseTeamMembershipsProps) {
  const { environmentId, page, perPage, options = {} } = props ?? {}
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(environmentId), [
      environmentId,
      page,
      perPage,
      `/environments/${environmentId}/team-memberships?page=${page}&perPage=${perPage}`,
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
            {
              role_id: data.roleId,
            }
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
    error,
    isError: !!error,
    isLinking: isMutating,
    isLoading: !error && !data,
    isMutating,
    isValidating,
    linkTeam,
    mutate,
    pageCount: data?.pageCount ?? 0,
  }
}

export { useTeamMemberships }
