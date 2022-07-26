import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (daemonId: number) =>
  devopnessApi.daemons.getDaemon(daemonId)

function useDaemon(daemonId: number, options: SWRConfiguration = {}) {
  const { data, error, isValidating } = useSWR(
    daemonId ? [daemonId, `/daemons/${daemonId}`] : undefined,
    fetcher,
    options
  )
  return {
    daemon: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useDaemon
