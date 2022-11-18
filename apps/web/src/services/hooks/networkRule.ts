import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (networkRuleId: number) =>
  devopnessApi.networkRules.getNetworkRule(networkRuleId)

function useNetworkRule(networkRuleId: number, options: SWRConfiguration = {}) {
  const { data, error, isValidating } = useSWR(
    networkRuleId ? [networkRuleId, `/cronjob/${networkRuleId}`] : undefined,
    fetcher,
    options
  )
  return {
    networkRule: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useNetworkRule
