import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

interface UseActionsProps {
  fetch: boolean
  key?: string
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

const fetcher = () => devopnessApi.actions.listActions()

function useActions({
  fetch = true,
  key = 'actions',
  options = {},
}: UseActionsProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(handleFetchSWR(fetch, key), fetcher, options)

  return {
    data: data?.data,
    isLoading: !error && !data?.data,
    isValidating: isValidating,
    isError: !!error,
    error,
  }
}

export { useActions }
