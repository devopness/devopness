import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  fetchDaemonsByProjectId: (
    projectId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.projects.daemons.listProjectDaemons(projectId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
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
    daemonProjectCreate: SdkModels.DaemonProjectCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.projects.daemons.addProjectDaemon(
          projectId,
          daemonProjectCreate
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
