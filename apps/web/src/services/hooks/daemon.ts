import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useHandleApiMutate } from './handleApiMutate'

const fetcher = async ([
  daemonId,
]: [
  number,
  string?,
]) => devopnessApi.daemons.getDaemon(daemonId)

function useDaemon(daemonId?: number, options: SWRConfiguration = {}) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    daemonId
      ? [
          daemonId,
          `/daemons/${daemonId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: daemonId } = data

    apiMutate(
      () => devopnessApi.daemons.deleteDaemon(daemonId),
      callbackSuccess,
      callbackError
    )
  }
  return {
    data: data?.data,
    isLoading: !error && !data,
    isError: !!error,
    error,
    isValidating,
    isRemoving: isMutating,
    isSubmitting: isMutating,
    remove,
    mutate,
  }
}

export { useDaemon }
export default useDaemon
