import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = (_key: string, page?: number) =>
  devopnessApi.credentials.listCredentials(page)

type UseCloudProvidersProps = {
  shouldFetch?: boolean
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useCloudProviders(props?: UseCloudProvidersProps) {
  const { shouldFetch = true, page, options = {} } = props ?? {}
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(shouldFetch, [
      `/profile/cloud-providers?page=${page}`,
      page,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
  }
}

export { useCloudProviders }
