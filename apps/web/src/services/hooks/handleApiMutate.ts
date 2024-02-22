import { useState } from 'react'

import type { SdkExceptions, ApiResponse } from '@devopness/sdk-js'
import path from 'path'

import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useAuth } from 'src/redux/auth'
import { isDefined } from 'src/utils/type-guards'

export const useHandleApiMutate = () => {
  const { requireUserPayment } = useAuth()
  const [
    isMutating,
    setIsMutating,
  ] = useState(false)
  const { notifyError, notifySuccess } = useNotifications()
  const { navigate } = useLocation()

  const callbackSuccessDefault = (response: ApiResponse<any>) => {
    if (isDefined(response.actionId))
      return navigate(path.join('/', 'actions', String(response.actionId)))

    notifySuccess('Operation completed successfully')
    navigate('../')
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
          return requireUserPayment({ isPaymentRequired: true })
        }
        return callbackError(error as SdkExceptions.ApiError<any>)
      } finally {
        setIsMutating(false)
      }
    },
  }
}
