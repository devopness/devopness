import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = () =>
  devopnessApi.static.environmentOptions.getStaticEnvironmentOptions()

type UseStaticEnvironmentProps = {
  shouldFetch?: boolean
  key?: string
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useStaticEnvironment(props?: UseStaticEnvironmentProps) {
  const {
    shouldFetch = true,
    key = 'static/environmentOptions',
    options = {},
  } = props ?? {}
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(handleFetchSWR(shouldFetch, key), fetcher, options)

  return {
    data: data?.data,
    isLoading: !error && !data && isValidating,
    isError: error,
    isValidating,
  }
}

export { useStaticEnvironment }
