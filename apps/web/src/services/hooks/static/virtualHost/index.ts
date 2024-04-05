import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = () =>
  devopnessApi.static.virtualHostOptions.getStaticVirtualHostOptions()

function useStaticVirtualHost(
  fetch: boolean = true,
  key: string = 'static/virtualHostOptions',
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(handleFetchSWR(fetch, key), fetcher, options)

  return {
    data: data?.data,
    isLoading: !error && !data && isValidating,
    isError: !!error,
    isValidating,
    error,
  }
}

export { useStaticVirtualHost }
