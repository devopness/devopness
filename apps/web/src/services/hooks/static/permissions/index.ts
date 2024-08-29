import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async () =>
  devopnessApi.static.permissions.listStaticPermissions()

function useStaticPermissions(props?: {
  shouldFetch?: boolean
  cacheKey?: string
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}) {
  const { shouldFetch, cacheKey, options } = {
    shouldFetch: true,
    cacheKey: 'static/permissions',
    options: {},
    ...props,
  }
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(handleFetchSWR(shouldFetch, cacheKey), fetcher, options)

  return {
    data: data?.data ?? [],
    isLoading: !error && !data && isValidating,
    isError: error,
    isValidating,
  }
}

export { useStaticPermissions }
