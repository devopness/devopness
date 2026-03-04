import { useCallback } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = (environmentId: number, page?: number, perPage?: number) =>
  devopnessApi.teams.listEnvironmentTeamMemberships(
    environmentId,
    page,
    perPage
  )

type Fetcher = Awaited<ReturnType<typeof fetcher>>

type UseEnvironmentTeamMembershipsProps = {
  environmentId?: number
  page?: number | null
  perPage?: number
  options?: SWRConfiguration<Fetcher, SdkExceptions.ErrorResponseData>
}

function useEnvironmentTeamMemberships(
  props?: UseEnvironmentTeamMembershipsProps
) {
  const { environmentId, page, perPage, options = {} } = props ?? {}

  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating, mutate } = useSWR<
    Fetcher,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(environmentId), [
      environmentId,
      page,
      perPage,
      `/environments/${environmentId}/team-memberships?page=${page}&perPage=${perPage}`,
    ]),
    () => fetcher(environmentId!, page!, perPage),
    options
  )

  const link = useCallback(
    async (
      data: { environmentId: number; teamId: number; roleId: number },
      callbackSuccess?: (
        response: Awaited<
          ReturnType<typeof devopnessApi.teams.linkTeamToEnvironment>
        >
      ) => void,
      callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
    ) => {
      apiMutate(
        () =>
          devopnessApi.teams.linkTeamToEnvironment(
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
    [
      apiMutate,
    ]
  )

  const unlink = useCallback(
    async (
      data: { environmentId: number; teamId: number },
      callbackSuccess?: (
        response: Awaited<
          ReturnType<typeof devopnessApi.teams.unlinkTeamFromEnvironment>
        >
      ) => void,
      callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
    ) => {
      apiMutate(
        () =>
          devopnessApi.teams.unlinkTeamFromEnvironment(
            data.environmentId,
            data.teamId
          ),
        callbackSuccess,
        callbackError
      )
    },
    [
      apiMutate,
    ]
  )

  return {
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isMutating,
    isValidating,
    link,
    mutate,
    pageCount: data?.pageCount ?? 0,
    unlink,
  }
}

export { useEnvironmentTeamMemberships }
