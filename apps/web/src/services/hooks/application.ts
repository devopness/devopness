import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (applicationId: string) => devopnessApi.applications.getApplication(parseInt(applicationId))

function useApplication(
  applicationId?: string,
  options: SWRConfiguration = {}
) {
  const { data, error } = useSWR(applicationId, fetcher, options)

  return {
    application: data?.data,
    isLoading: !error && !data,
    isError: error,
  }
}

export default useApplication
