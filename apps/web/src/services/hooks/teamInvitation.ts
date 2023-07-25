import { useState } from 'react'

import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'

const fetcher = async (page: number) =>
  devopnessApi.users.teamInvitations.listUserTeamInvitations(page)

const useTeamInvitation = (
  page: number | null = 1,
  options: SWRConfiguration = {}
) => {
  const [
    isAccepting,
    setIsAccepting,
  ] = useState(false)
  const { data, error, isValidating, mutate } = useSWR(
    page
      ? [
          page,
          `/teams/invitations?page=${page}`,
        ]
      : '/teams/invitations/',
    fetcher,
    options
  )

  const accept = async (
    invitationId: string,
    callbackSuccess?: (response: ApiResponse<SdkModels.Team>) => void,
    callbackError?: (error: Error) => void
  ) => {
    setIsAccepting(true)

    handleApiMutate(
      async () =>
        devopnessApi.teamInvitations.acceptTeamInvitation(invitationId),
      callbackSuccess!,
      callbackError!
    )

    setIsAccepting(false)
  }

  return {
    teamsInvitations: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    isAccepting,
    mutate,
    accept,
  }
}

export default useTeamInvitation
