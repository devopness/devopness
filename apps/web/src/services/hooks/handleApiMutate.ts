import { useState } from 'react'

import { useAuth } from 'src/redux/auth'

export const useHandleApiMutate = () => {
  const { requireUserPayment } = useAuth()
  const [
    isMutating,
    setIsMutating,
  ] = useState(false)
  return {
    isMutating,
    apiMutate: async <Success, Error>(
      fetcher: () => Promise<Success> | Promise<Error>,
      callbackSuccess?: (response: Awaited<Success> | any) => void,
      callbackError?: (response: Error) => void
    ) => {
      try {
        setIsMutating(true)
        const response = await fetcher()
        return callbackSuccess && callbackSuccess(response as Awaited<Success>)
      } catch (error) {
        if ((error as any)?.status === 402) {
          return requireUserPayment({ isPaymentRequired: true })
        }
        return callbackError && callbackError(error as Error)
      } finally {
        setIsMutating(false)
      }
    },
  }
}
