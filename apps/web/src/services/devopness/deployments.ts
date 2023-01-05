import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  fetchDeployment: (
    actionId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.actions.getAction(actionId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  addApplicationDeployment: (
    applicationId: number,
    applicationDeploymentCreate: SdkModels.DeploymentApplicationCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.applications.addApplicationDeployment(
          applicationId,
          applicationDeploymentCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
