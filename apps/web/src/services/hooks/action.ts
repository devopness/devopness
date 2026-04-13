import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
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

  const retryAction = async (
    action: {
      id: SdkModels.Action['id']
    },
    callbackSuccess?: (
      response: Awaited<ReturnType<typeof devopnessApi.actions.retryAction>>
    ) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    try {
      const response = await devopnessApi.actions.retryAction(action.id)

      callbackSuccess?.(response)
    } catch (error) {
      callbackError?.(error as SdkExceptions.ErrorResponseData)
    }
  }

  return {
    openedAction: data?.data,
    data: data?.data,
    isLoading: !error && !data?.data,
    isValidating: isValidating,
    isError: !!error,
    error,
    retryAction,
  }
}

export { useAction }
