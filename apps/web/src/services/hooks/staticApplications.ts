import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async () =>
  devopnessApi.static.applicationOptions.getStaticApplicationOptions()

function useStaticApplications(
  fetch: boolean = true,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    fetch
      ? [
          `static/applications`,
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

export { useStaticApplications }
