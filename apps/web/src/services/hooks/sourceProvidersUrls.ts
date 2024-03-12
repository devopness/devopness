import type { SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = () =>
  devopnessApi.static.sourceProviderOptions.listStaticSourceProviderOptions()

type UseSourceProvidersUrlsProps = {
  shouldFetch?: boolean
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useSourceProvidersUrls(props?: UseSourceProvidersUrlsProps) {
  const { shouldFetch = true, options = {} } = props ?? {}
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(shouldFetch, [
      `/source-providers-urls/`,
    ]),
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
