import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async () =>
  devopnessApi.static.serviceOptions.getStaticServiceOptions()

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
