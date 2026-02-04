import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = (tokenId: string) =>
  devopnessApi.apiTokens.getUserPersonalAccessToken(tokenId)

export const useUserToken = (
  tokenId?: string,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const isFetchingEnabled = isDefined(tokenId)

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isFetchingEnabled, [
      tokenId,
      `users/personal-access-tokens/${tokenId}`,
    ]),
    fetcher,
    options
  )

  const create = async (
    {
      name,
      expiresAt,
    }: {
      name: string
      expiresAt: string
    },
    callbackSuccess: (
      response: ApiResponse<SdkModels.PersonalAccessToken>
    ) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.apiTokens.addUserPersonalAccessToken({
          name,
          expires_at: expiresAt,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const rotate = async (
    { expiresAt }: { expiresAt: string },
    callbackSuccess: (
      response: ApiResponse<SdkModels.PersonalAccessTokenRotateResponse>
    ) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(tokenId)) return
    apiMutate(
      () =>
        devopnessApi.apiTokens.rotateUserPersonalAccessToken(tokenId, {
          id: tokenId,
          expires_at: expiresAt,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const revoke = async (
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(tokenId)) return
    apiMutate(
      () => devopnessApi.apiTokens.revokeUserPersonalAccessToken(tokenId),
      callbackSuccess,
      callbackError
    )
  }

  /**
   * This function is added here to fulfill the type requirements of type (ResourceHook) on `useResource` hook.
   *
   * @see useResource implementation: `src/hooks/useResource.ts:57`
   */
  const remove = () => {}

  return {
    isError: !!error,
    isLoading: isFetchingEnabled && !error && !data,
    isSubmitting: isMutating,
    data: data?.data,
    error,
    isMutating,
    isValidating,
    create,
    rotate,
    revoke,
    remove,
  }
}
