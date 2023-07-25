import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (applicationId: number) =>
  devopnessApi.applications.getApplication(applicationId)

export const useApplication = (
  applicationId: number,
  options: SWRConfiguration = {}
) => {
  const { data, error } = useSWR<ApiResponse<SdkModels.Application>>(
    applicationId
      ? [
          applicationId,
          `applications/${applicationId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    application: data?.data,
  }
}
