import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (_key: string, environmentId: number, page: number) =>
  devopnessApi.environments.networkRules.listEnvironmentNetworkRules(
    environmentId,
    page
  )

type UseNetworkRulesProps = {
  environmentId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useNetworkRules({
  environmentId,
  page,
  options = {},
}: UseNetworkRulesProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(environmentId), [
      `/environments/${environmentId}/network-rules?page=${page}`,
      environmentId,
      page,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
  }
}

export { useNetworkRules }
