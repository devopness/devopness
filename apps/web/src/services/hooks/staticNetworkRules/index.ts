import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../devopness/api'

const fetcher = async () =>
  devopnessApi.static.networkRuleOptions.getStaticNetworkRuleOptions()

function useStaticNetworkRules(
  fetch: boolean = true,
  key: string = 'static/network-rules',
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    fetch
      ? [
          key,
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

export { useStaticNetworkRules }
