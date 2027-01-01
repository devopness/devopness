import { useState } from 'react'
import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { getApiUnavailableOverlayDetail } from 'src/helpers/apiUnavailableOverlay'
import { isApiUnavailableError } from 'src/helpers/isApiUnavailableError'
import { useNotifications } from 'src/hooks/notification'
import { useEventListener } from 'src/hooks/useEventListener'
import { markApiUnavailable } from 'src/services/devopness/apiAvailability'
import { isValidAction } from 'src/utils/typeGuards'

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
  const [isMutating, setIsMutating] = useState(false)
  const { notifyError, notifySuccess } = useNotifications()
  const navigate = useNavigate()

  const callbackSuccessDefault = (response: ApiResponse<unknown>) => {
    if (isValidAction(response.actionId))
      return navigate({ to: `/actions/${response.actionId}` })

    notifySuccess('Operation completed successfully')
    navigate({ to: '..' })
  }

  const callbackErrorDefault = (response: SdkExceptions.ApiError<any>) => {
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
      ) => void | Promise<void> = callbackSuccessDefault,
      callbackError: (
        response: SdkExceptions.ApiError<any>
      ) => void = callbackErrorDefault,
      options: { handle404Locally?: boolean } = {}
    ) => {
      try {
        setIsMutating(true)
        const response = await fetcher()
        return await callbackSuccess(response)
      } catch (error) {
        /**
         * Writes must use the same outage overlay as reads. A refused
         * connection has no HTTP status, so it would otherwise become a toast
         * while the rest of the page still looked usable.
         */
        if (isApiUnavailableError(error)) {
          markApiUnavailable()
          return dispatchEventServiceUnavailable(
            getApiUnavailableOverlayDetail(error)
          )
        }

        switch ((error as any)?.status) {
          case 402:
            return dispatchEventPaymentRequired({
              message: (error as any)?.message,
            })
          case 403:
            dispatchEventUnauthorized()
            break
          case 404:
            if (options.handle404Locally) break
            return dispatchEventNotFound()
          case 500:
            return dispatchEventServerError()
          default:
            break
        }

        return callbackError(error as SdkExceptions.ApiError<any>)
      } finally {
        setIsMutating(false)
      }
    },
  }
}
