import devopnessApi, { handleApiResponse } from './api'

export default {
  getPipelines: (resourceType: string, resourceId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.pipelines.resources.listPipelines(resourceType, resourceId),
    ...others
  ),
}
