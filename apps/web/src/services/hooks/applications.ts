import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.applications.listEnvironmentApplications(
    environmentId,
    page
  )

function useApplications(
  environmentId: number,
  page: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR(
    page
      ? [
          environmentId,
          page,
          `${environmentId}/applications/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    applications: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useApplications
