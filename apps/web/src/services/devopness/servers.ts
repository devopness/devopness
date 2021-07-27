import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  addServerToProject: (
    projectId: number,
    serverCreate: SdkModels.ServerCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.projects.servers.addServerToProject(
          projectId,
          serverCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchServersByProjectId: (
    projectId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.projects.servers.listProjectServers(projectId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchListEnvironmentServers: (
    environmentId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.environments.servers.listEnvironmentServers(environmentId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchServerPendingCommands: (
    serverId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.servers.getServerCommands(serverId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchServerById: (
    serverId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.servers.getServer(serverId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  updateServer: (
    serverId: number,
    serverUpdate: SdkModels.ServerUpdate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.servers.updateServer(serverId, serverUpdate),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  convertToHostname: devopnessApi.servers.convertToHostname,
}
