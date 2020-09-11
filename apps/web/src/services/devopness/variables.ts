import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  listApplicationVariables: (applicationId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.applications.listApplicationVariables(applicationId),
    ...others
  ),
  addVariableToApplication: (
    applicationId: number,
    applicationVariableCreate: SdkModels.ApplicationVariableCreate,
    ...others: Function[]
  ) => handleApiResponse(
    devopnessApi.applications.addVariableToApplication(applicationId, applicationVariableCreate),
    ...others
  ),
  deleteVariable: (variableId: number, ...others: Function[]) => handleApiResponse(
    devopnessApi.variables.deleteVariable(variableId),
    ...others
  ),
}
