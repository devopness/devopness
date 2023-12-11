import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../devopness/api'
import type { MutateNetworkRuleFormData } from 'src/pages/NetworkRules/New'

const fetcher = async () =>
  devopnessApi.static.networkRuleOptions.getStaticNetworkRuleOptions()

// TODO: move this hook to src/services/hooks/static, see: https://devopness.atlassian.net/browse/DVN-13217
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

  const protocolOptions: MutateNetworkRuleFormData['protocol'][] =
    data?.data?.protocols.map((protocol) => ({
      label: protocol.human_readable,
      value: {
        protocol: protocol.value,
        defaults: protocol.defaults,
      },
    })) ?? []
  const directionOptions: MutateNetworkRuleFormData['direction'][] =
    data?.data?.directions.map((direction) => ({
      label: direction.human_readable,
      value: direction.value,
    })) ?? []
  const dataOptions = {
    protocols: protocolOptions,
    directions: directionOptions,
  }

  return {
    data: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    dataOptions,
  }
}

export { useStaticNetworkRules }
