import devopnessApi, { handleApiResponse } from '../../../app/services/devopness/api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  listApplicationVariables: (applicationId: number, ...others: any): SdkModels.ApplicationVariable[] => handleApiResponse(
    devopnessApi.applications.listApplicationVariables(applicationId),
    ...others
  ),
  addVariableToApplication: (applicationId: number, applicationVariableCreate: SdkModels.ApplicationVariableCreate, ...others: any): SdkModels.ApplicationVariable => handleApiResponse(
    devopnessApi.applications.addVariableToApplication(applicationId, applicationVariableCreate),
    ...others
  ),
  deleteVariable: (variableId: number, ...others: any): void => handleApiResponse(
    devopnessApi.variables.deleteVariable(variableId),
    ...others
  ),
}
