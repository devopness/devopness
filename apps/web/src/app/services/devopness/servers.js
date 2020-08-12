import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  createServer: (projectId, serverCreate, ...others) => handleApiResponse(
    devopnessApi.projects.servers.addServerToProject(projectId, serverCreate),
    ...others
  ),
  getServersByProjectId: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.servers.listProjectServers(projectId),
    ...others
  ),
  getServerPendingCommands: (serverId, ...others) => handleApiResponse(
    devopnessApi.servers.getServerCommands(serverId),
    ...others
  ),
  getServerDetails: (serverId, ...others) => handleApiResponse(
    devopnessApi.servers.getServer(serverId),
    ...others
  ),
  deleteServer: (serverId, ...others) => handleApiResponse(
    devopnessApi.servers.deleteServer(serverId),
    ...others
  ),
}
