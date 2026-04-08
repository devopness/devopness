import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  page,
  perPage,
]: [
  number?,
  number?,
  string?,
]) => devopnessApi.organizations.listOrganizations(page, perPage)

type UseOrganizationsProps = {
  page?: number | null
  perPage?: number
  shouldFetch?: boolean
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useOrganizations(props: UseOrganizationsProps) {
  let { page, perPage, shouldFetch = true, options = {} } = props ?? {}

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(shouldFetch, [
      page,
      perPage,
      `/organizations?page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    pageCount: data?.pageCount ?? 0,
  }
}

export { useOrganizations }
