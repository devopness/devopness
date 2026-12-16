import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/typeGuards'
import type { SWRConfiguration } from 'swr'
import useSWR, { preload } from 'swr'

const getActionLogKey = (
  actionId: number | undefined,
  targetId: number | undefined,
  actionStepOrder: number | undefined
) => [
  actionId,
  targetId,
  actionStepOrder,
  `action/${actionId}/targets/${targetId}/steps/${actionStepOrder}/logs`,
]

const fetcher = ([actionId, targetId, actionStepOrder]: [
  number,
  number,
  number,
]) => devopnessApi.logs.getActionLog(actionId, actionStepOrder, targetId)

/** Starts a log request early so the panel can render cached data as soon as it opens. */
const preloadActionLog = (
  actionId: number,
  targetId: number | undefined,
  actionStepOrder: number | undefined
) => {
  if (!isDefined(targetId) || !isDefined(actionStepOrder)) return

  // A closed panel has no mounted useLog to receive a failed preload, so the
  // rejection needs a handler here. Opening the panel still fetches and reports
  // the error through useLog.
  return preload(
    getActionLogKey(actionId, targetId, actionStepOrder),
    fetcher
  ).catch(() => undefined)
}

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
      getActionLogKey(actionId, targetId, actionStepOrder)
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

export { preloadActionLog, useLog }
