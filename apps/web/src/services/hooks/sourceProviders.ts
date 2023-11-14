import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (page: number) =>
  devopnessApi.sourceProviders.listSourceProviders(page)

function useSourceProviders(
  page: number | null | undefined,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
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
    data: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useSourceProviders
export { useSourceProviders }
