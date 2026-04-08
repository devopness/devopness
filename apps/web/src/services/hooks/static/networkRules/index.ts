import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  _key,
]: [
  string?,
]) => devopnessApi.static.getStaticNetworkRuleOptions()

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
