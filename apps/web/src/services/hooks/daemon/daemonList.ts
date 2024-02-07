import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async (environmentId: number, page: number | undefined) =>
  devopnessApi.environments.daemons.listEnvironmentDaemons(environmentId, page)

export const useDaemons = (
  environmentId: number | undefined,
  page?: number | undefined,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(Boolean(environmentId || page), [
      environmentId,
      page,
      `environments/${environmentId}/daemons/?page=${page}`,
    ]),
    fetcher,
    options
  )

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    // TODO: use data instead of daemonList with data?.data, because is the pattern used in the rest of the app
    // also this facilitates the use to get some hook dynamic like in 'useResource' hook
    // example: src/services/hooks/network/networkList.ts
    daemonList: data?.data,
    pageCount: data?.pageCount,
  }
}
