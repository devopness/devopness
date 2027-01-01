import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

const useTeamInvitation = () => {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const accept = (
    invitationId?: string,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.teamInvitations.acceptTeamInvitation>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void,
    options?: { handle404Locally?: boolean }
  ) => {
    apiMutate(
      () => devopnessApi.teamInvitations.acceptTeamInvitation(invitationId!),
      callbackSuccess,
      callbackError,
      options
    )
  }

  const reject = (
    invitationId?: string,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.teamInvitations.rejectTeamInvitation>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.teamInvitations.rejectTeamInvitation(invitationId!),
      callbackSuccess,
      callbackError
    )
  }

  return {
    accept,
    isMutating,
    reject,
  }
}

export { useTeamInvitation }
