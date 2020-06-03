import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  fetchProcessesByProjectId: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.daemons.listProjectDaemons(projectId),
    ...others
  ),
  addProcess: (projectId, processCreate, ...others) => handleApiResponse(
    devopnessApi.projects.daemons.addDaemonToProject(projectId, processCreate),
    ...others
  ),
  deleteProcess: (processId, ...others) => handleApiResponse(
    devopnessApi.daemons.deleteDaemon(processId),
    ...others
  )
}
