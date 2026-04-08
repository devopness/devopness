import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  serviceCode,
  regionCode,
  _key,
]: [
  string,
  string,
  string,
]) =>
  devopnessApi.static.listStaticCloudInstancesByCloudProviderServiceCodeAndRegionCode(
    serviceCode,
    regionCode
  )

type UseStaticCloudProviderServiceInstancesProps = {
  shouldFetch?: boolean
  key?: string
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
  cloudProviderServiceCode: string
  regionCode: string
}

function useStaticCloudProviderServiceInstances(
  props?: UseStaticCloudProviderServiceInstancesProps
) {
  const {
    shouldFetch = true,
    key = 'static/cloudProviderServiceInstances',
    options = {},
    cloudProviderServiceCode,
    regionCode,
  } = props ?? {}
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(shouldFetch && !!cloudProviderServiceCode && !!regionCode, [
      cloudProviderServiceCode,
      regionCode,
      key,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data,
    isLoading: !error && !data && isValidating,
    isError: error,
    isValidating,
  }
}

export { useStaticCloudProviderServiceInstances }
