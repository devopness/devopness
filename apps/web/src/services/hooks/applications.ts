import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.applications.listEnvironmentApplications(
    environmentId,
    page
  )

function useApplications(
  environmentId: number | undefined,
  page: number | null,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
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
    ...data,
    data: data?.data,
    applications: data,
    isLoading: !error && !data,
    pageCount: data?.pageCount ?? 0,
    isError: error,
    isValidating,
  }
}

export { useApplications }
