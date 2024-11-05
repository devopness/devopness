import { useState } from 'react'

import type { SdkExceptions, ApiResponse } from '@devopness/sdk-js'

import { useNotifications } from 'src/hooks/notification'
import { useEventListener } from 'src/hooks/useEventListener'
import useLocation from 'src/hooks/useLocation'
import { joinPaths } from 'src/utils/joinPaths'
import { isValidAction } from 'src/utils/type-guards'

export const useHandleApiMutate = () => {
  const { dispatchEvent: dispatchPaymentRequiredEvent } = useEventListener(
    '@devopness-402-API-Error'
  )
  const [
    isMutating,
    setIsMutating,
  ] = useState(false)
  const { notifyError, notifySuccess } = useNotifications()
  const { navigate } = useLocation()

  const callbackSuccessDefault = (response: ApiResponse<unknown>) => {
    if (isValidAction(response.actionId))
      return navigate(
        joinPaths([
          '/',
          'actions',
          String(response.actionId) as ':actionId',
        ])
      )

    notifySuccess('Operation completed successfully')
    navigate('../')
  }

  const callbackErrorDefault = (response: SdkExceptions.ApiError<unknown>) => {
    notifyError(response.message)
  }

  return {
    isMutating,
    // TODO: improve types in 'apiMutate' to infer response/error based on 'fetcher' function
    // without having to pass the types manually / use generics
    apiMutate: async <Fetcher extends (...args: any) => any, Error = any>(
      fetcher: Fetcher,
      callbackSuccess: (
        response: Awaited<ReturnType<Fetcher>> | any
      ) => void = callbackSuccessDefault,
      callbackError: (
        response: SdkExceptions.ApiError<Error>
      ) => void = callbackErrorDefault
    ) => {
      try {
        setIsMutating(true)
        const response = await fetcher()
        return callbackSuccess(response)
      } catch (error) {
        if ((error as any)?.status === 402) {
          dispatchPaymentRequiredEvent({ message: (error as any)?.message })
          return
        }
        return callbackError(error as SdkExceptions.ApiError<unknown>)
      } finally {
        setIsMutating(false)
      }
    },
  }
}
