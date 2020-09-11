import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchDaemonsByProjectId: (projectId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.daemons.listProjectDaemons(projectId),
    ...others
  ),
  fetchDaemonsById: (daemonId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.daemons.getDaemon(daemonId),
    ...others
  ),
  addDaemons: (projectId: number, daemonsCreate: SdkModels.Daemon, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.daemons.addDaemonToProject(projectId, daemonsCreate),
    ...others
  ),
  deleteDaemons: (daemonId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.daemons.deleteDaemon(daemonId),
    ...others
  )
}
