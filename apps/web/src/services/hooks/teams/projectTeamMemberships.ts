import { useCallback } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = (projectId: number, page?: number, perPage?: number) =>
  devopnessApi.teams.listProjectTeamMemberships(projectId, page, perPage)

type Fetcher = Awaited<ReturnType<typeof fetcher>>

type UseProjectTeamMembershipsProps = {
  projectId?: number
  page?: number | null
  perPage?: number
  options?: SWRConfiguration<Fetcher, SdkExceptions.ErrorResponseData>
}

function useProjectTeamMemberships(props?: UseProjectTeamMembershipsProps) {
  const { projectId, page, perPage, options = {} } = props ?? {}

  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating, mutate } = useSWR<
    Fetcher,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(projectId), [
      projectId,
      page,
      perPage,
      `/projects/${projectId}/team-memberships?page=${page}&perPage=${perPage}`,
    ]),
    () => fetcher(projectId!, page!, perPage),
    options
  )

  const link = useCallback(
    async (
      data: { projectId: number; teamId: number; roleId: number },
      callbackSuccess?: (
        response: Awaited<
          ReturnType<typeof devopnessApi.teams.linkTeamToProject>
        >
      ) => void,
      callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
    ) => {
      apiMutate(
        () =>
          devopnessApi.teams.linkTeamToProject(data.projectId, data.teamId, {
            role_id: data.roleId,
          }),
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
      data: { projectId: number; teamId: number },
      callbackSuccess?: (
        response: Awaited<
          ReturnType<typeof devopnessApi.teams.unlinkTeamFromProject>
        >
      ) => void,
      callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
    ) => {
      apiMutate(
        () =>
          devopnessApi.teams.unlinkTeamFromProject(data.projectId, data.teamId),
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

export { useProjectTeamMemberships }
