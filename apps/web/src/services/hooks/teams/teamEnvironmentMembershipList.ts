import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (teamId: number, page?: number, perPage?: number) =>
  devopnessApi.teams.memberships.listTeamMemberships(teamId, page, perPage)

type UseTeamEnvironmentMembershipProps = {
  teamId?: number
  page?: number | null
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useTeamEnvironmentMembership({
  teamId,
  page,
  perPage,
  options = {},
}: UseTeamEnvironmentMembershipProps) {
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(teamId), [
      teamId,
      page,
      perPage,
      `/teams/${teamId}/memberships?page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    mutate,
    pageCount: data?.pageCount ?? 0,
  }
}

export { useTeamEnvironmentMembership }
