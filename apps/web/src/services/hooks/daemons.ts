import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.daemons.listEnvironmentDaemons(environmentId, page)

// TODO: this hook is duplicated delete them
/**
 * @deprecated Please use `useDaemons` from `src/services/hooks/daemon/daemonList.ts`
 */
function useDaemons(
  environmentId: number,
  page: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR(
    page
      ? [
          environmentId,
          page,
          `${environmentId}/daemons/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )
  return {
    daemons: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useDaemons
