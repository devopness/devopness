import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchProjectServices: (projectId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.services.listProjectServices(projectId),
    ...others
  ),
  reloadServiceById: (serviceId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.services.reloadService(serviceId),
    ...others
  ),
  restartServiceById: (serviceId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.services.restartService(serviceId),
    ...others
  ),
  updateStatusServiceById: (serviceId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.services.updateServiceStatus(serviceId),
    ...others
  ),
  addServiceToProject: (projectId: number, serviceCreate: SdkModels.ServiceCreate, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.services.addServiceToProject(projectId, serviceCreate),
    ...others
  )
}
