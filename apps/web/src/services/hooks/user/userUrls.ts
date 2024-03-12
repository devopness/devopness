import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = () => devopnessApi.users.getUserUrls()

type UseUserUrlsProps = {
  shouldFetch?: boolean
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useUserUrls(props?: UseUserUrlsProps) {
  const { shouldFetch = true, options = {} } = props ?? {}
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(handleFetchSWR(shouldFetch, `/profile/billing/urls`), fetcher, options)

  return {
    data: data?.data,
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    mutate,
  }
}

export { useUserUrls }
