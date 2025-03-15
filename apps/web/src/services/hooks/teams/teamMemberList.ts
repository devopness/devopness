import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (teamId: number, page?: number, perPage?: number) =>
  devopnessApi.teams.members.listTeamMembers(teamId, page, perPage)

type UseTeamMembersProps = {
  teamId: number | undefined
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useTeamMembers({
  teamId,
  page,
  perPage,
  options = {},
}: UseTeamMembersProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(teamId), [
      teamId,
      page,
      perPage,
      `/teams/${teamId}?page=${page}&perPage=${perPage}`,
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
    pageCount: data?.pageCount ?? 0,
  }
}

export { useTeamMembers }
