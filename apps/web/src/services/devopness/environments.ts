import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  addEnvironment: (
    projectId: number,
    environmentCreate: SdkModels.EnvironmentProjectCreate,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.projects.environments.addProjectEnvironment(
          projectId,
          environmentCreate
        ),
      ...others
    ),
  deleteEnvironmentById: (environmentId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.environments.deleteEnvironment(environmentId),
      ...others
    ),
  fetchEnvironmentById: (environmentId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.environments.getEnvironment(environmentId),
      ...others
    ),
}
