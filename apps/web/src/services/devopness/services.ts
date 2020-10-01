import { SdkModels } from '@devopness/sdk-js'
import devopnessApi, { handleApiResponse } from './api'

export default {
  addServiceToProject: (projectId: number, serviceCreate: SdkModels.ServiceCreate, ...others: Function[]) => handleApiResponse(
    devopnessApi.projects.services.addServiceToProject(projectId, serviceCreate),
    ...others
  )
}
