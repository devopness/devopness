import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  addServerToEnvironment: (
    environmentId: number,
    serverCreate: SdkModels.ServerEnvironmentCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.environments.servers.addEnvironmentServer(
          environmentId,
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
  convertToHostname: (serverName: string) =>
    devopnessApi.servers.convertToHostname(serverName),
}
