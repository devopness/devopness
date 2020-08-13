import devopnessApi, { handleApiResponse } from '../../../app/services/devopness/api'
import { SdkModels } from '@devopness/sdk-js'
import { variables } from '.'

export default {
  listApplicationVariables: (applicationId: number, ...others: any): SdkModels.ApplicationVariable => handleApiResponse(
    devopnessApi.applications.listApplicationVariables(applicationId),
    ...others
  ),
  deleteVariable: (variableId: number, ...others: any): void => handleApiResponse(
    devopnessApi.variables.deleteVariable(variableId),
    ...others
  ),
}
