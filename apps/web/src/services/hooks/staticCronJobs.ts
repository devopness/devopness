import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async () =>
  devopnessApi.static.cronJobOptions.getStaticCronJobOptions()

// TODO: move this hook to src/services/hooks/static, see: https://devopness.atlassian.net/browse/DVN-13217
export default function useStaticCronJobs(
  fetch: boolean = true,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.CronJobOptions>
  >(
    fetch
      ? [
          `static/cronjobs`,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    staticCronJobs: data,
    data: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}
