import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = () =>
  devopnessApi.static.networkRuleOptions.getStaticNetworkRuleOptions()

function useStaticNetworkRules(
  shouldFetch: boolean = true,
  key: string = 'static/network-rules',
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(shouldFetch, [
      key,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
  }
}

export { useStaticNetworkRules }
