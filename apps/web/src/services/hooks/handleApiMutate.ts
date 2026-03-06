import { useState } from 'react'
import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { useNotifications } from 'src/hooks/notification'
import { useEventListener } from 'src/hooks/useEventListener'
import { isValidAction } from 'src/utils/type-guards'

export const useHandleApiMutate = () => {
  const { dispatchEvent: dispatchEventPaymentRequired } = useEventListener(
    '@devopness-402-API-Error'
  )
  const { dispatchEvent: dispatchEventUnauthorized } = useEventListener(
    '@devopness-403-API-Error'
  )
  const { dispatchEvent: dispatchEventNotFound } = useEventListener(
    '@devopness-404-API-Error'
  )
  const { dispatchEvent: dispatchEventServerError } = useEventListener(
    '@devopness-500-API-Error'
  )
  const { dispatchEvent: dispatchEventServiceUnavailable } = useEventListener(
    '@devopness-503-API-Error'
  )
  const [
    isMutating,
    setIsMutating,
  ] = useState(false)
  const { notifyError, notifySuccess } = useNotifications()
  const navigate = useNavigate()

  const callbackSuccessDefault = (response: ApiResponse<unknown>) => {
    if (isValidAction(response.actionId))
      return navigate({ to: `/actions/${response.actionId}` })

    notifySuccess('Operation completed successfully')
    navigate({ to: '..' })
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
        switch ((error as any)?.status) {
          case 402:
            return dispatchEventPaymentRequired({
              message: (error as any)?.message,
            })
          case 403:
            dispatchEventUnauthorized()
            break
          case 404:
            return dispatchEventNotFound()
          case 500:
            return dispatchEventServerError()
          case 503:
            return dispatchEventServiceUnavailable()
          default:
            break
        }

        return callbackError(error as SdkExceptions.ApiError<unknown>)
      } finally {
        setIsMutating(false)
      }
    },
  }
}
