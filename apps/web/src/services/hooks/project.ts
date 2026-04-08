import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'

const fetcher = async ([
  projectId,
]: [
  number,
  string?,
]) => devopnessApi.projects.getProject(projectId)

// TODO: refactor this hook to receive an object, like:
// {
//   projectId: number
//   options: SWRConfiguration
//   key: string
// }
// with this way (using a object), add more "params" or remove them, it will be easier to maintain
const useProject = (
  projectId?: number | undefined,
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {},
  key = `/projects/${projectId}`
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(Boolean(projectId), [
      projectId,
      key,
    ]),
    fetcher,
    options
  )

  interface UpdateDataProps {
    projectId: number
    name: string
  }

  const modify = {
    update: async (
      { projectId, name }: UpdateDataProps,
      callbackSuccess: (response: ApiResponse<void>) => void,
      callbackError?: (response: SdkExceptions.ApiError<any>) => void
    ) => {
      apiMutate(
        () =>
          devopnessApi.projects.updateProject(projectId, {
            name,
            id: projectId,
          }),
        callbackSuccess,
        callbackError
      )
    },
  }

  const add = (
    data: SdkModels.ProjectOrganizationCreate & { organizationId: string },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.projects.addOrganizationProject>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.projects.addOrganizationProject(data.organizationId, data),
      callbackSuccess,
      callbackError
    )
  }

  /**
   * Remove (delete) a project
   *
   * @param data.resourceId - Uses generic `resourceId` param for consistency with RemoveResourceContent component
   * which calls remove() on any resource type. Destructured to `projectId` for clarity within this hook.
   */
  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (
      response: Awaited<ReturnType<typeof devopnessApi.projects.deleteProject>>
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    const { resourceId: projectId } = data
    apiMutate(
      () => devopnessApi.projects.deleteProject(projectId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    project: data,
    data: data?.data,
    isLoading: !error && !data,
    isValidating,
    isError: !!error,
    error,
    mutate,
    add,
    modify,
    remove,
    isUpdating: isMutating,
    isSubmitting: isMutating,
  }
}

export default useProject
export { useProject }
