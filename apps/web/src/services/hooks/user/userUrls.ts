import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async () => devopnessApi.users.getUserUrls()

export const useUserUrls = (options: SWRConfiguration = {}) => {
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(`users/urls`, fetcher, options)

  return {
    data: data?.data,
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    mutate,
  }
}
