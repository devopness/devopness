import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (cronJobId: number) =>
  devopnessApi.cronjobs.getCronJob(cronJobId)

function useCronJob(cronJobId?: number, options: SWRConfiguration = {}) {
  const { data, error, isValidating } = useSWR(
    cronJobId ? [cronJobId, `/cronjob/${cronJobId}`] : undefined,
    fetcher,
    options
  )
  return {
    cronJob: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useCronJob
