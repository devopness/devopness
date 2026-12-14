import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/typeGuards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = ([clientId]: [string]) =>
  devopnessApi.users.listUserOAuthClients().then((response) => ({
    ...response,
    data: response.data.find((client) => client.client_id === clientId),
  }))

/**
 * Single-client lifecycle for a connected app. The API has no read-by-id
 * endpoint, so the client is resolved from the connected list.
 */
export const useUserOAuthClient = (
  clientId?: string,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const isFetchingEnabled = isDefined(clientId)

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isFetchingEnabled, [
      clientId,
      `users/oauth/clients/${clientId}`,
    ]),
    fetcher,
    options
  )

  const disconnect = async (
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(clientId)) return
    apiMutate(
      () => devopnessApi.users.deleteUserOAuthClient(clientId),
      callbackSuccess,
      callbackError
    )
  }

  /**
   * Adapter for the shared remove flow used by the disconnect screen.
   * `RemoveResourceForm` reads `name` from this payload for confirmation.
   */
  const remove = async (
    _data: { resourceId: string | number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    await disconnect(callbackSuccess, callbackError)
  }

  return {
    isError: !!error,
    isLoading: isFetchingEnabled && !error && !data,
    isSubmitting: isMutating,
    data: data?.data,
    error,
    isMutating,
    isValidating,
    disconnect,
    remove,
  }
}
