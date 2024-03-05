import type { SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = () =>
  devopnessApi.static.sourceProviderOptions.listStaticSourceProviderOptions()

function useSourceProvidersUrls(props?: {
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}) {
  const options = props?.options ?? {}
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    [
      `/source-providers-urls/`,
    ],
    fetcher,
    options
  )

  return {
    data: data?.data.reduce(
      (data, { provider_name, connect_url }) => ({
        ...data,
        [provider_name]: connect_url,
      }),
      {} as Record<`${SdkModels.SourceProviderName}`, string>
    ),
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export { useSourceProvidersUrls }
