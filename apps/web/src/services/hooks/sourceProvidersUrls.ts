import { SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

/**
 * TODO: update @devopness/sdk-js version and replace this promise.All with devopnessApi.static.sourceProviderOptions
 *
 * @see {@link https://github.com/devopness/devopness/releases/tag/v2.121.0}
 */
const fetcher = () =>
  Promise.all(
    Object.values(SdkModels.SourceProviderName).map((sourceProvider) =>
      devopnessApi.socialAccounts.getSocialAccountStatus(sourceProvider)
    )
  )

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
    data: data
      ?.map(({ data }) => ({
        provider: data.provider as `${SdkModels.SourceProviderName}`,
        connect_url: data.connect_url,
      }))
      .reduce(
        (data, response) => ({
          ...data,
          [response.provider]: response.connect_url,
        }),
        {} as Record<`${SdkModels.SourceProviderName}`, string>
      ),
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export { useSourceProvidersUrls }
