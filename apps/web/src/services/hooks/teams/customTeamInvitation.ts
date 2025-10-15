// TODO - REMOVE THIS CUSTOM HOOK ONCE SDK IS UPDATED WITH ADJUSTS TO HANDLE PUBLIC INVITATIONS
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { ApiResponse } from '@devopness/sdk-js'
import { ApiBaseService } from '@devopness/sdk-js/dist/services'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

type InvitationCreatePayload =
  | {
      type: 'email'
      email: string
    }
  | {
      type: 'public'
      email?: undefined
    }

type ListInvitation = SdkModels.InvitationRelation & {
  type: string
}

type AddInvitation = {
  data: SdkModels.Invitation & {
    token: string
  }
}

class CustomTeamInvitationsService extends ApiBaseService {
  public async listTeamInvitations(
    teamId: number,
    page?: number,
    perPage?: number,
    includePublicInvitation?: boolean
  ) {
    const response = await this.get<ListInvitation[]>(
      `/teams/${teamId}/invitations?page=${page}&perPage=${perPage}&include_public_invitation=${includePublicInvitation}`
    )

    return new ApiResponse(response)
  }

  public async addTeamInvitation(
    teamId: number,
    invitation: InvitationCreatePayload
  ) {
    const response = await this.post(`/teams/${teamId}/invitations`, invitation)
    return new ApiResponse(response)
  }

  public async acceptPublicTeamInvitation(
    teamInvitationId: string,
    token: string
  ) {
    const response = await this.post(
      `/team-invitations/${teamInvitationId}/accept?token=${token}`
    )
    return new ApiResponse(response)
  }
}

const customInvitationsService = new CustomTeamInvitationsService()

const fetcher = (
  teamId: number,
  page?: number,
  perPage?: number,
  includePublicInvitation?: boolean
) =>
  customInvitationsService.listTeamInvitations(
    teamId,
    page,
    perPage,
    includePublicInvitation
  )

type UseCustomTeamInvitationProps = {
  teamId: number | undefined
  page?: number
  perPage?: number
  includePublicInvitation?: boolean
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

/**
 * Custom hook to handle public and private team invitations
 */
function useCustomTeamInvitation({
  teamId,
  page,
  perPage,
  includePublicInvitation = true,
  options = {},
}: UseCustomTeamInvitationProps) {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(teamId), [
      teamId,
      page,
      perPage,
      includePublicInvitation,
      `/teams/${teamId}/invitations?page=${page}&perPage=${perPage}&include_public_invitation=${includePublicInvitation}`,
    ]),
    () => fetcher(teamId as number, page, perPage, includePublicInvitation),
    options
  )

  const invitation = async (
    teamId: number,
    invitation: InvitationCreatePayload,
    callbackSuccess: (response: AddInvitation) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => customInvitationsService.addTeamInvitation(teamId, invitation),
      callbackSuccess,
      callbackError
    )
  }

  const accept = async (
    teamInvitationId: string,
    token: string,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        customInvitationsService.acceptPublicTeamInvitation(
          teamInvitationId,
          token
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    isSendingInvitation: isMutating,
    pageCount: data?.pageCount ?? 0,
    mutate,
    invitation,
    accept,
  }
}

export { useCustomTeamInvitation }
export type { InvitationCreatePayload }
