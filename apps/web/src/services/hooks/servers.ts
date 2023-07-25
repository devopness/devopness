import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.servers.listEnvironmentServers(environmentId, page)

function useServers(
  environmentId: number,
  page: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR(
    page && environmentId
      ? [
          environmentId,
          page,
          `${environmentId}/servers/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )
  return {
    servers: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useServers
