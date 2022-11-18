import devopnessApi, { handleApiResponse } from './api'

export default {
  getPipelines: (
    resourceType: string,
    resourceId: number,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.pipelines.listPipelinesByResourceType(
          resourceId,
          resourceType
        ),
      ...others
    ),
}
