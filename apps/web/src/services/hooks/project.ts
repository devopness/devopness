import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from './handleApiMutate'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (projectId: number) =>
  devopnessApi.projects.getProject(projectId)

const useProject = (
  projectId: number | undefined,
  options: SWRConfiguration = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    ApiResponse<SdkModels.Project>
  >(
    projectId
      ? [
          projectId,
        ]
      : undefined,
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

  return {
    project: data,
    data: data?.data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    mutate,
    modify,
    isUpdating: isMutating,
  }
}

export default useProject
export { useProject }
