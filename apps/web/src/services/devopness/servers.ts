import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  createServer: (projectId: number, serverCreate: SdkModels.ServerCreate, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.servers.addServerToProject(projectId, serverCreate),
    ...others
  ),
  getServersByProjectId: (projectId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.servers.listProjectServers(projectId),
    ...others
  ),
  getServerPendingCommands: (serverId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.servers.getServerCommands(serverId),
    ...others
  ),
  getServerDetails: (serverId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.servers.getServer(serverId),
    ...others
  ),
}
