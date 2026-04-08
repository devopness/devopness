import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = ([
  projectId,
  tokenId,
]: [
  number,
  string,
  string?,
]) => devopnessApi.apiTokens.getProjectApiToken(projectId, tokenId)

export const useProjectAPIToken = (
  projectId: number | undefined,
  tokenId?: string,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(projectId) && isDefined(tokenId), [
      projectId,
      tokenId,
      `projects/${projectId}/tokens/${tokenId}`,
    ]),
    fetcher,
    options
  )

  const create = async (
    {
      name,
      roleId,
      expiresAt,
    }: {
      name: string
      roleId: number
      expiresAt: string
    },
    callbackSuccess: (response: ApiResponse<SdkModels.ApiToken>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(projectId)) return
    apiMutate(
      () =>
        devopnessApi.apiTokens.addProjectApiToken(projectId, {
          name,
          role_id: roleId,
          expires_at: expiresAt,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const rotate = async (
    {
      expiresAt,
    }: {
      expiresAt: string
    },
    callbackSuccess: (
      response: ApiResponse<SdkModels.ApiTokenRotateResponse>
    ) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(projectId) || !isDefined(tokenId)) return
    apiMutate(
      () =>
        devopnessApi.apiTokens.rotateProjectApiToken(projectId, tokenId, {
          expires_at: expiresAt,
          id: tokenId,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const revoke = async (
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(projectId) || !isDefined(tokenId)) return
    apiMutate(
      () => devopnessApi.apiTokens.revokeProjectApiToken(projectId, tokenId),
      callbackSuccess,
      callbackError
    )
  }

  /**
   * This function is used by the shared remove flow wrapper for project API token
   * revoke screens (via `RemoveResourceContent`) and performs the same destructive
   * action as `revoke`.
   *
   * @see useResource implementation: `src/hooks/useResource.ts:57`
   */
  const remove = async (
    data: {
      resourceId: string | number
    },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    const { resourceId: projectTokenId } = data

    if (!isDefined(projectId) || !isDefined(projectTokenId)) return

    apiMutate(
      () =>
        devopnessApi.apiTokens.revokeProjectApiToken(
          projectId,
          String(projectTokenId)
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    isError: !!error,
    isLoading: !error && !data,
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
