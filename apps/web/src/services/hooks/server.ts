import { SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (serverId: number) => {
  const response = await devopnessApi.servers.getServer(serverId)
  return response
}

const useServer = (serverId?: number, options: SWRConfiguration = {}) => {
  const { data, error, isValidating } = useSWR(
    serverId ? [serverId, `server/${serverId}`] : undefined,
    fetcher,
    options
  )
  return {
    server: data,
    data: data?.data as SdkModels.Server,
    isLoading: !error && !data,
    isValidating,
    isError: error,
  }
}

export default useServer
