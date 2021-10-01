import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchDaemonsByProjectId: (projectId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.projects.daemons.listProjectDaemons(projectId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  fetchListEnvironmentDaemons: (environmentId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.environments.daemons.listEnvironmentDaemons(environmentId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  fetchDaemonById: (daemonId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.daemons.getDaemon(daemonId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  addDaemons: (projectId: number, daemonsCreate: SdkModels.DaemonCreate, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.projects.daemons.addDaemonToProject(projectId, daemonsCreate),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  updateDaemon: (daemonId: number, daemonUpdate: SdkModels.DaemonUpdate, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.daemons.updateDaemon(daemonId, daemonUpdate),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  ),
  deleteDaemon: (daemonId: number, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.daemons.deleteDaemon(daemonId),
    callbackSuccess,
    callbackError,
    { handleResponse: (response) => response }
  )
}
