import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (projectId: number) =>
  devopnessApi.projects.getProject(projectId)

export const useProject = (
  projectId: number,
  options: SWRConfiguration = {}
) => {
  const { data, error } = useSWR<ApiResponse<SdkModels.Project>>(
    projectId ? [projectId, `projects/${projectId}`] : undefined,
    fetcher,
    options
  )

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    project: data?.data,
  }
}
