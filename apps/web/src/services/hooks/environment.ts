import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'

const fetcher = ([
  environmentId,
]: [
  number,
  string,
]) => devopnessApi.environments.getEnvironment(environmentId)

const useEnvironment = (
  environmentId?: number,
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(environmentId), [
      environmentId,
      `/environments/${environmentId}`,
    ]),
    fetcher,
    options
  )

  const create = async (
    {
      projectId,
      ...environmentProjectCreate
    }: Parameters<
      typeof devopnessApi.projects.environments.addProjectEnvironment
    >[1] & {
      projectId?: number | undefined
    },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.projects.environments.addProjectEnvironment
        >
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.projects.environments.addProjectEnvironment(
          projectId!,
          environmentProjectCreate
        ),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    {
      id: resourceId,
      ...environmentUpdate
    }: { id?: number } & Omit<
      Parameters<typeof devopnessApi.environments.updateEnvironment>[1],
      'id'
    >,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.environments.updateEnvironment>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.environments.updateEnvironment(resourceId!, {
          ...environmentUpdate,
          id: resourceId!,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const unarchive = async (
    environmentId: number | undefined,
    callbackSuccess: (
      response: Awaited<
        ReturnType<typeof devopnessApi.environments.unarchiveEnvironment>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.environments.unarchiveEnvironment(environmentId!),
      callbackSuccess,
      callbackError
    )
  }

  const archive = async (
    environmentId: number | undefined,
    callbackSuccess: (
      response: Awaited<
        ReturnType<typeof devopnessApi.environments.archiveEnvironment>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.environments.archiveEnvironment(environmentId!),
      callbackSuccess,
      callbackError
    )
  }

  /**
   * Remove (delete) an environment
   *
   * @param data.resourceId - Uses generic `resourceId` param for consistency with RemoveResourceContent component
   * which calls remove() on any resource type. Destructured to `environmentId` for clarity within this hook.
   */
  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (
      response: Awaited<
        ReturnType<typeof devopnessApi.environments.deleteEnvironment>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    const { resourceId: environmentId } = data
    apiMutate(
      () => devopnessApi.environments.deleteEnvironment(environmentId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    isValidating,
    isUpdating: isMutating,
    data: data?.data,
    isLoading: !error && !data,
    isError: !!error,
    error,
    isSubmitting: isMutating,
    create,
    update,
    mutate,
    unarchive,
    isUnarchiving: isMutating,
    archive,
    isArchiving: isMutating,
    remove,
    isMutating,
  }
}

export default useEnvironment
export { useEnvironment }
