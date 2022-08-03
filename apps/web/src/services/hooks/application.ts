import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (applicationId: number) =>
  devopnessApi.applications.getApplication(applicationId)

function useApplication(
  applicationId?: number,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR(
    applicationId
      ? [applicationId, `/application/${applicationId}`]
      : undefined,
    fetcher,
    options
  )

  return {
    application: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useApplication
