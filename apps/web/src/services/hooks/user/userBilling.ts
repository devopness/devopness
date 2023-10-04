import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async () => devopnessApi.users.getUserBilling()

export const useUserBilling = (options: SWRConfiguration = {}) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(`users/billing`, fetcher, options)

  return {
    data: data?.data,
    error: error,
    isError: !!error,
    isLoading: !error && !data && isValidating,
    isValidating,
  }
}
