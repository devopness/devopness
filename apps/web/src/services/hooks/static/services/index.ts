import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../../devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async () =>
  devopnessApi.static.serviceOptions.getStaticServiceOptions()

function useStaticServices(
  fetch: boolean = true,
  key = 'static/services',
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(handleFetchSWR(fetch, key), fetcher, options)

  return {
    data: data?.data,
    isLoading: !error && !data && isValidating,
    isError: error,
    isValidating,
  }
}

export { useStaticServices }
