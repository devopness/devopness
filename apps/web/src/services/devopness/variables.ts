import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  listApplicationVariables: (
    applicationId: number,
    pagination: Record<string, number>,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.applications.listApplicationVariables(
          applicationId,
          pagination.page,
          pagination.perPage
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  getVariable: (
    variableId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.variables.getVariable(variableId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  addVariableToApplication: (
    applicationId: number,
    applicationVariableCreate: SdkModels.VariableCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.applications.addVariableToApplication(
          applicationId,
          applicationVariableCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  updateVariable: (
    variableId: number,
    variableUpdate: SdkModels.VariableUpdate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.variables.updateVariable(variableId, variableUpdate),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  deleteVariable: (
    variableId: number,
    callbackSuccess?: Function,
    callbackError?: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.variables.deleteVariable(variableId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
