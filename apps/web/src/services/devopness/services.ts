import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchProjectServices: (
    projectId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.projects.services.listProjectServices(projectId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchListEnvironmentServices: (
    environmentId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.environments.services.listEnvironmentServices(
          environmentId
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchServiceById: (
    serviceId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.services.getService(serviceId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  addServiceToProject: (
    projectId: number,
    serviceCreate: SdkModels.ServiceCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.projects.services.addServiceToProject(
          projectId,
          serviceCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  reloadServiceById: (
    serviceId: number,
    serviceReload: SdkModels.ServiceReload,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.services.reloadService(serviceId, serviceReload),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  restartServiceById: (
    serviceId: number,
    serviceRestart: SdkModels.ServiceRestart,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.services.restartService(serviceId, serviceRestart),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  updateStatusServiceById: (
    serviceId: number,
    serviceStatusUpdate: SdkModels.ServiceStatusUpdate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.services.updateServiceStatus(
          serviceId,
          serviceStatusUpdate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  updateServiceById: (
    serviceId: number,
    serviceUpdate: SdkModels.ServiceUpdate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.services.updateService(serviceId, serviceUpdate),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  deleteServiceById: (
    serviceId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.services.deleteService(serviceId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
