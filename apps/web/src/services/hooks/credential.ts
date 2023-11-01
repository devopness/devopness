import { useCallback } from 'react'

import type { ApiResponse, SdkModels, SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'

const fetcher = async (credentialId: number) =>
  devopnessApi.credentials.getCredential(credentialId)

const useCredential = (
  credentialId?: number,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    credentialId
      ? [
          credentialId,
          `/cloud-provider/${credentialId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const deleteCredential = useCallback(
    async (
      credentialId: number,
      callbackSuccess?: (response: ApiResponse<void>) => void,
      callbackError?: (error: Error) => void
    ) => {
      handleApiMutate<
        ApiResponse<void>,
        SdkExceptions.ApiError<SdkModels.TeamRelation>
      >(
        () => devopnessApi.credentials.deleteCredential(credentialId),
        callbackSuccess,
        callbackError
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      mutate,
    ]
  )

  return {
    data: data?.data,
    credential: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
    deleteCredential,
  }
}

export default useCredential
export { useCredential }
