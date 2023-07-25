import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.cronjobs.listEnvironmentCronJobs(
    environmentId,
    page
  )

function useCronJobs(
  environmentId: number,
  page: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR(
    page
      ? [
          environmentId,
          page,
          `${environmentId}/cronjobs/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )
  return {
    cronJobs: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useCronJobs
