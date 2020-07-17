import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  fetchDaemonsByProjectId: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.daemons.listProjectDaemons(projectId),
    ...others
  ),
  fetchDaemonsById: (processId, ...others) => handleApiResponse(
    devopnessApi.daemons.getDaemon(processId),
    ...others
  ),
  addDaemons: (projectId, daemonsCreate, ...others) => handleApiResponse(
    devopnessApi.projects.daemons.addDaemonToProject(projectId, daemonsCreate),
    ...others
  ),
  deleteDaemons: (daemonsId, ...others) => handleApiResponse(
    devopnessApi.daemons.deleteDaemon(daemonsId),
    ...others
  )
}
