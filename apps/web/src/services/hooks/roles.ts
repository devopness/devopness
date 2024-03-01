import type { SdkModels, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (_key: string, projectId: number, page?: number) =>
  devopnessApi.projects.roles.listProjectRoles(projectId, page)

type UseRolesProps = {
  projectId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useRoles({ projectId, page, options = {} }: UseRolesProps) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(projectId), [
      `/projects/${projectId}/roles?page=${page}`,
      projectId,
    ]),
    fetcher,
    options
  )

  interface CreateProps {
    projectId: number
    role: SdkModels.RoleProjectCreate
  }

  const create = async (
    { projectId, role }: CreateProps,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.projects.roles.addProjectRole>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.projects.roles.addProjectRole(projectId, role),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
    isCreating: isMutating,
    create,
    mutate,
  }
}

export { useRoles }
