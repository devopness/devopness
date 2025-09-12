import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = (page?: number, perPage?: number) =>
  devopnessApi.apiTokens.listUserPersonalAccessTokens(page, perPage)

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
