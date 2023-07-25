import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (page: number) =>
  devopnessApi.users.teamInvitations.listUserTeamInvitations(page)

const useTeamInvitationList = (
  page: number | null = 1,
  options: SWRConfiguration = {}
) => {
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

  return {
    teamsInvitations: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    mutate,
  }
}

export default useTeamInvitationList
