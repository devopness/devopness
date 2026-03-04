import { useCallback } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = (organizationId: string, page?: number, perPage?: number) =>
  devopnessApi.teams.listOrganizationTeamMemberships(
    organizationId,
    page,
    perPage
  )

type Fetcher = Awaited<ReturnType<typeof fetcher>>

type UseOrganizationTeamMembershipsProps = {
  organizationId?: string
  page?: number | null
  perPage?: number
  options?: SWRConfiguration<Fetcher, SdkExceptions.ErrorResponseData>
}

function useOrganizationTeamMemberships(
  props?: UseOrganizationTeamMembershipsProps
) {
  const { organizationId, page, perPage, options = {} } = props ?? {}

  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating, mutate } = useSWR<
    Fetcher,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(organizationId), [
      organizationId,
      page,
      perPage,
      `/organizations/${organizationId}/team-memberships?page=${page}&perPage=${perPage}`,
    ]),
    () => fetcher(organizationId!, page!, perPage),
    options
  )

  const link = useCallback(
    async (
      data: { organizationId: string; teamId: number; roleId: number },
      callbackSuccess?: (
        response: Awaited<
          ReturnType<typeof devopnessApi.teams.linkTeamToOrganization>
        >
      ) => void,
      callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
    ) => {
      apiMutate(
        () =>
          devopnessApi.teams.linkTeamToOrganization(
            data.organizationId,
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
      data: { organizationId: string; teamId: number },
      callbackSuccess?: (
        response: Awaited<
          ReturnType<typeof devopnessApi.teams.unlinkTeamFromOrganization>
        >
      ) => void,
      callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
    ) => {
      apiMutate(
        () =>
          devopnessApi.teams.unlinkTeamFromOrganization(
            data.organizationId,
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

export { useOrganizationTeamMemberships }
