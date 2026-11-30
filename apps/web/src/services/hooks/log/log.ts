import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([actionId, targetId, actionStepOrder]: [
  number,
  number,
  number,
]) => devopnessApi.logs.getActionLog(actionId, actionStepOrder, targetId)

const useLog = (
  actionId: number | undefined,
  targetId: number | undefined,
  actionStepOrder: number | undefined,
  options: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  > = {}
) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(
      isDefined(actionId) && isDefined(targetId) && isDefined(actionStepOrder),
      [
        actionId,
        targetId,
        actionStepOrder,
        `action/${actionId}/targets/${targetId}/steps/${actionStepOrder}/logs`,
      ]
    ),
    fetcher,
    options
  )

  return {
    data: data?.data,
    isLoading: !error && !data?.data,
    isValidating: isValidating,
    isError: !!error,
    error,
  }
}

export { useLog }
