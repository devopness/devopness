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

type UseProjectTeamMembershipsProps = {
  projectId?: number
  page?: number | null
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useProjectTeamMemberships(props?: UseProjectTeamMembershipsProps) {
  const { projectId, page, perPage, options = {} } = props ?? {}
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(projectId), [
      projectId,
      page,
      perPage,
      `/projects/${projectId}/team-memberships?page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )

  const linkTeam = useCallback(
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

export { useProjectTeamMemberships }
