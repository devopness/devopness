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
]) => devopnessApi.apiTokens.listUserPersonalAccessTokens(page, perPage)

/**
 * Hook for listing Personal Access Tokens (collection view).
 *
 * Responsibility split:
 * - single-token reads/mutations are handled by `useUserToken`
 * - this hook is for paginated collection reads used by token summaries/lists
 */

interface UseUserTokensProps {
  page?: number | null
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
  shouldFetch?: boolean
}

export const useUserTokens = ({
  shouldFetch = true,
  page,
  perPage,
  options = {},
}: UseUserTokensProps) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(shouldFetch, [
      page,
      perPage,
      `profile/tokens?page=${page}&perPage=${perPage}`,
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
