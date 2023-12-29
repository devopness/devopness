import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../../devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async () =>
  devopnessApi.static.cronJobOptions.getStaticCronJobOptions()

function useStaticCronJobs(
  fetch: boolean = true,
  key = 'static/cronjobs',
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.CronJobOptions>
  >(handleFetchSWR(fetch, key), fetcher, options)

  return {
    staticCronJobs: data,
    data: data?.data,
    isLoading: !error && !data && isValidating,
    isError: error,
    isValidating,
  }
}

export { useStaticCronJobs }
