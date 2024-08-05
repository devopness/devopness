import type { SdkModels, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (environmentId: number) =>
  devopnessApi.environments.getEnvironment(environmentId)

const useEnvironment = (
  environmentId?: number,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(environmentId), [
      environmentId,
      `environment/${environmentId}`,
    ]),
    fetcher,
    options
  )

  const create = async (
    {
      projectId,
      ...environmentCreate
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
    if (!isDefined(projectId)) return

    apiMutate(
      () =>
        devopnessApi.projects.environments.addProjectEnvironment(
          projectId,
          environmentCreate
        ),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    data: SdkModels.EnvironmentUpdate,
    callbackSuccess: (
      response: Awaited<
        ReturnType<typeof devopnessApi.environments.updateEnvironment>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.environments.updateEnvironment(data.id, data),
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
    if (!isDefined(environmentId)) return

    apiMutate(
      () => devopnessApi.environments.unarchiveEnvironment(environmentId),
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
    if (!isDefined(environmentId)) return

    apiMutate(
      () => devopnessApi.environments.archiveEnvironment(environmentId),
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
    isMutating,
  }
}

export default useEnvironment
export { useEnvironment }
