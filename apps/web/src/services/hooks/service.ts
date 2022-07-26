import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (environmentId: number) => {
  return devopnessApi.services.getService(environmentId)
}

const useService = (serviceId: number, options: SWRConfiguration = {}) => {
  const { data, error, isValidating } = useSWR(
    serviceId ? [serviceId, `/service/${serviceId}`] : undefined,
    fetcher,
    options
  )
  return {
    service: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useService
