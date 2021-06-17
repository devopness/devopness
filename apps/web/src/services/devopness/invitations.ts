import { SdkModels } from '@devopness/sdk-js'
import devopnessApi, { handleApiResponse } from './api'

export default {
  fetchEnvironmentInvitations: (
    environmentId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () => {
        return devopnessApi.environments.invitations.listEnvironmentInvitations(
          environmentId
        )
      },
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    )
  },
  sendInvitation: (
    environmentId: number,
    invitationCreate: SdkModels.InvitationCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () => {
        return devopnessApi.environments.invitations.sendInvitation(
          environmentId,
          invitationCreate
        )
      },
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    )
  },
  acceptInvitation: (
    invitationId: string,
    token: string,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () => {
        return devopnessApi.invitations.acceptInvitation(invitationId, token)
      },
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    )
  },
}
