import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  listApplicationVariables: (applicationId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.applications.listApplicationVariables(applicationId),
    ...others
  ),
  getVariable: (variableId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.variables.getVariable(variableId),
    ...others
  ),
  addVariableToApplication: (
    applicationId: number,
    applicationVariableCreate: SdkModels.VariableCreate,
    ...others: Function[]
  ) => handleApiResponse(
    () => devopnessApi.applications.addVariableToApplication(applicationId, applicationVariableCreate),
    ...others
  ),
  updateVariable: (
    variableId: number,
    variableUpdate: SdkModels.VariableUpdate,
    ...others: Function[]
  ) => {
    return handleApiResponse(
      () => devopnessApi.variables.updateVariable(variableId, variableUpdate),
      ...others
    )
  },
  deleteVariable: (variableId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.variables.deleteVariable(variableId),
    ...others
  ),
}
