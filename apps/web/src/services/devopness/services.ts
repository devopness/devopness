import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchServiceById: (serviceId: number, callbackSuccess: any, callbackError: any) => handleApiResponse(
    () => devopnessApi.services.getService(serviceId),
    callbackSuccess,
    callbackError
  ),
  deleteServiceById: (serviceId: number, callbackSuccess: any, callbackError: any) => handleApiResponse(
    () => devopnessApi.services.deleteService(serviceId),
    callbackSuccess,
    callbackError
  ),
  reloadServiceById: (
    serviceId: number,
    serviceReload: SdkModels.ServiceReload,
    callbackSuccess: any,
    callbackError: any
  ) => handleApiResponse(
    () => devopnessApi.services.reloadService(serviceId, serviceReload),
    callbackSuccess,
    callbackError
  ),
  restartServiceById: (
    serviceId: number,
    serviceRestart: SdkModels.ServiceRestart,
    callbackSuccess: any,
    callbackError: any
  ) => handleApiResponse(
    () => devopnessApi.services.restartService(serviceId, serviceRestart),
    callbackSuccess,
    callbackError
  ),
  updateStatusServiceById: (
    serviceId: number,
    serviceStatusUpdate: SdkModels.ServiceStatusUpdate,
    callbackSuccess: any,
    callbackError: any
  ) => handleApiResponse(
    () => devopnessApi.services.updateServiceStatus(serviceId, serviceStatusUpdate),
    callbackSuccess,
    callbackError
  ),
  fetchProjectServices: (projectId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.services.listProjectServices(projectId),
    ...others
  ),
  addServiceToProject: (projectId: number, serviceCreate: SdkModels.ServiceCreate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.services.addServiceToProject(projectId, serviceCreate),
    ...others
  )
}
