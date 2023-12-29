import type { SdkModels, ApiResponse } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../../devopness/api'
import type { OptionProps } from 'src/components/Forms'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async (
  cloudProviderServiceCode: SdkModels.CloudProviderServiceCode
) =>
  devopnessApi.static.cloudProviderServices.getStaticCloudProviderService(
    cloudProviderServiceCode
  )

function useStaticCloudProviderServices(
  cloudProviderServiceCode:
    | SdkModels.ServerCloudServiceCode
    | SdkModels.CloudProviderServiceCode
    | undefined,
  key = 'static/cloud-providers-services',
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.CloudProviderService>
  >(
    handleFetchSWR(Boolean(cloudProviderServiceCode), [
      cloudProviderServiceCode,
      key,
    ]),
    fetcher,
    options
  )
  const regionOptions: OptionProps[] =
    data?.data?.regions?.map(({ code, name }) => ({
      value: code,
      label: name,
    })) || []

  return {
    data: data,
    isLoading: !data && !error && isValidating,
    isError: error,
    regionAsFormOptions: regionOptions,
  }
}

export { useStaticCloudProviderServices }
