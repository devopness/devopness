import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async () =>
  devopnessApi.static.serverOptions.getStaticServerOptions()

function useStaticServer(
  fetch: boolean = true,
  key: string = 'static/serverOptions',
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

export { useStaticServer }
