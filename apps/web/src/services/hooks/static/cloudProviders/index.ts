import type { SdkModels, ApiResponse } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../../devopness/api'
import type { OptionProps } from 'src/components/Forms'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async () =>
  devopnessApi.static.cloudProviderOptions.listStaticCloudProviderOptions()

function useStaticCloudProviders(
  fetch: boolean = true,
  key = 'static/cloud-providers',
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.CloudProviderOptionsRelation[]>
  >(handleFetchSWR(fetch, key), fetcher, options)

  const validCloudProviders = data?.data || []
  const cloudProvidersOptions: OptionProps<SdkModels.CloudProviderOptionsRelation>[] =
    validCloudProviders.map((cloudProvider) => ({
      value: { ...cloudProvider },
      label: cloudProvider.name,
      icon: cloudProvider.code,
    }))

  return {
    data: data,
    isLoading: !data && !error && isValidating,
    isValidating,
    isError: error,
    cloudProvidersAsFormOptions: cloudProvidersOptions,
  }
}

export { useStaticCloudProviders }
