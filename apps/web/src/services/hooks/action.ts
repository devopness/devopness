import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  actionId,
]: [
  number,
]) => devopnessApi.actions.getAction(actionId)

function useAction(
  actionId: number | null | undefined,
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(actionId), [
      actionId,
    ]),
    fetcher,
    options
  )

  return {
    openedAction: data?.data,
    data: data?.data,
    isLoading: !error && !data?.data,
    isValidating: isValidating,
    isError: !!error,
    error,
  }
}

export { useAction }
