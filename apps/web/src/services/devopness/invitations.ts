import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  sendInvitation: (
    environmentId: number,
    invitationCreate: SdkModels.InvitationCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () => {
        return devopnessApi.users.getCurrentUser()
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
