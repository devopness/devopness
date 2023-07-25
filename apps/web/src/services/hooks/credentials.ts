import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (page: number) =>
  devopnessApi.credentials.listCredentials(page)

function useCredentials(page: number | null, options: SWRConfiguration = {}) {
  const { data, error, isValidating } = useSWR(
    page
      ? [
          page,
          `/credentials/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    credentials: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useCredentials
