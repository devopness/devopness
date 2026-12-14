import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([page, perPage]: [number?, number?, string?]) =>
  devopnessApi.users.listUserOAuthClients(page, perPage)

/**
 * Paginated collection reads for the connected apps summary.
 * Single-client reads and the disconnect mutation live in `useUserOAuthClient`.
 */
interface UseUserOAuthClientsProps {
  page?: number | null
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
  shouldFetch?: boolean
}

export const useUserOAuthClients = ({
  shouldFetch = true,
  page,
  perPage,
  options = {},
}: UseUserOAuthClientsProps) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(shouldFetch, [
      page,
      perPage,
      `profile/connected-apps?page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )

  return {
    error,
    isError: !!error,
    isLoading: !error && !data,
    data: data?.data ?? [],
    isValidating,
    pageCount: data?.pageCount ?? 0,
  }
}
