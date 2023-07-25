import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async () =>
  devopnessApi.static.applicationOptions.getStaticApplicationOptions()

function useStaticApplications(
  fetch: boolean = true,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.ApplicationOptions>
  >(
    fetch
      ? [
          `static/applications`,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    staticApplications: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useStaticApplications
