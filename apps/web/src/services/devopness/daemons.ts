import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchDaemonsByProjectId: (projectId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.daemons.listProjectDaemons(projectId),
    ...others
  ),
  fetchDaemonById: (daemonId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.daemons.getDaemon(daemonId),
    ...others
  ),
  addDaemons: (projectId: number, daemonsCreate: SdkModels.Daemon, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.daemons.addDaemonToProject(projectId, daemonsCreate),
    ...others
  ),
  deleteDaemon: (daemonId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.daemons.deleteDaemon(daemonId),
    ...others
  )
}
