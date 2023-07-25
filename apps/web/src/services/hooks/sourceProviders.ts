import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (page: number) =>
  devopnessApi.sourceProviders.listSourceProviders(page)

function useSourceProviders(
  page: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR(
    page
      ? [
          page,
          `/sourceProviders/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )
  return {
    sourceProviders: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useSourceProviders
