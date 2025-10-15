import { useMemo } from 'react'

import type { SdkExceptions } from '@devopness/sdk-js'

import { useCustomTeamInvitation } from './customTeamInvitation'
import { MAX_RESOURCES_PER_PAGE } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

type UseTeamInvitationProps = {
  /** The unique UUID of the given invitation */
  teamInvitationId: string | undefined
} & Pick<Parameters<typeof useCustomTeamInvitation>[0], 'teamId' | 'options'>

function useTeamInvitation({
  teamInvitationId,
  ...props
}: UseTeamInvitationProps) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, isError, isLoading } =
    useCustomTeamInvitation({
      ...props,
      page: 1,
      perPage: MAX_RESOURCES_PER_PAGE,
    })

  const teamInvitation = useMemo(
    () => data.find(({ id }) => id === teamInvitationId),
    [
      data,
      teamInvitationId,
    ]
  )

  const remove = async (
    data: { teamInvitationId: string },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.teamInvitations.deleteTeamInvitation>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.teamInvitations.deleteTeamInvitation(
          data.teamInvitationId
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: teamInvitation,
    error,
    isError: isError,
    isLoading: isLoading || !teamInvitation,
    isMutating,
    isSubmitting: isMutating,
    isValidating,
    remove,
  }
}

export { useTeamInvitation }
