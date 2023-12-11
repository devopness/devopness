import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async () =>
  devopnessApi.static.serviceOptions.getStaticServiceOptions()

// TODO: move this hook to src/services/hooks/static, see: https://devopness.atlassian.net/browse/DVN-13217
function useStaticServices(
  fetch: boolean = true,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    fetch
      ? [
          `static/services`,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    data: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export { useStaticServices }
