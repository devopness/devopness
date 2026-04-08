import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  urlSlug,
  page,
  perPage,
]: [
  string,
  number?,
  number?,
  string?,
]) => devopnessApi.teams.listOrganizationTeams(urlSlug, page, perPage)

type UseTeamsProps = {
  urlSlug: string | undefined
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useTeams({ urlSlug, page, perPage, options = {} }: UseTeamsProps) {
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(urlSlug), [
      urlSlug,
      page,
      perPage,
      `/@${urlSlug}/teams?page=${page}&perPage=${perPage}`,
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

export { useTeams }
