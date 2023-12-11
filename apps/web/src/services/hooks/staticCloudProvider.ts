import type { SdkModels, ApiResponse } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import type { OptionProps } from 'src/components/Forms'

const fetcher = async () =>
  devopnessApi.static.cloudProviderOptions.listStaticCloudProviderOptions()

// TODO: move this hook to src/services/hooks/static, see: https://devopness.atlassian.net/browse/DVN-13217
function useStaticCloudProviders(
  fetch: boolean = true,
  options: SWRConfiguration = {}
) {
  const { data, error } = useSWR<
    ApiResponse<SdkModels.CloudProviderOptionsRelation[]>
  >(
    fetch
      ? [
          `static/cloud-providers`,
        ]
      : undefined,
    fetcher,
    options
  )
  const validCloudProviders = data?.data || []
  const cloudProvidersOptions: OptionProps<SdkModels.CloudProviderOptionsRelation>[] =
    validCloudProviders.map((cloudProvider) => ({
      value: { ...cloudProvider },
      label: cloudProvider.name,
      icon: cloudProvider.code,
    }))

  return {
    data: data,
    isLoading: !data && !error,
    isError: error,
    cloudProvidersAsFormOptions: cloudProvidersOptions,
  }
}

export { useStaticCloudProviders }
