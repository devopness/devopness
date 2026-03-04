import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

type TeamMembershipsFilterBy = 'organization' | 'project' | 'environment'

const fetcher = (
  teamId: number,
  page?: number,
  perPage?: number,
  filterBy?: TeamMembershipsFilterBy
) => devopnessApi.teams.listTeamMemberships(teamId, page, perPage, filterBy)

type Fetcher = Awaited<ReturnType<typeof fetcher>>

type UseTeamMembershipsProps = {
  teamId?: number
  filterBy?: TeamMembershipsFilterBy
  page?: number | null
  perPage?: number
  options?: SWRConfiguration<Fetcher, SdkExceptions.ErrorResponseData>
}

function useTeamMemberships(props?: UseTeamMembershipsProps) {
  const { teamId, filterBy, page, perPage, options = {} } = props ?? {}

  const { data, error, isValidating, mutate } = useSWR<
    Fetcher,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(teamId), [
      teamId,
      page,
      perPage,
      filterBy,
      `/teams/${teamId}/memberships?page=${page}&perPage=${perPage}&filterBy=${filterBy}`,
    ]),
    () => fetcher(teamId!, page!, perPage, filterBy),
    options
  )

  return {
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    isSubmitting: isValidating,
    mutate,
    pageCount: data?.pageCount ?? 0,
  }
}

export { useTeamMemberships }
