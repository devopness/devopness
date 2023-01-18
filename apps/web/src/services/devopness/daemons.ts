import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  fetchDaemonById: (
    daemonId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.daemons.getDaemon(daemonId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  addDaemons: (
    projectId: number,
    daemonEnvironmentCreate: SdkModels.DaemonEnvironmentCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.environments.daemons.addEnvironmentDaemon(
          projectId,
          daemonEnvironmentCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  updateDaemon: (
    daemonId: number,
    daemonUpdate: SdkModels.DaemonUpdate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.daemons.updateDaemon(daemonId, daemonUpdate),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  deleteDaemon: (
    daemonId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.daemons.deleteDaemon(daemonId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
