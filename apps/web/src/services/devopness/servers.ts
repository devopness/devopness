import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  addServerToProject: (projectId: number, serverCreate: SdkModels.ServerCreate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.servers.addServerToProject(projectId, serverCreate),
    ...others
  ),
  fetchServersByProjectId: (projectId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.servers.listProjectServers(projectId),
    ...others
  ),
  fetchServerPendingCommands: (serverId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.servers.getServerCommands(serverId),
    ...others
  ),
  fetchServerbyId: (serverId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.servers.getServer(serverId),
    ...others
  ),
  updateServer: (serverId: number, serverUpdate: SdkModels.ServerUpdate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.servers.updateServer(serverId, serverUpdate),
    ...others
  ),
}
