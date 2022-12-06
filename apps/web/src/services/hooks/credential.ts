import { useCallback } from 'react'

import { ApiResponse, SdkModels, SdkExceptions } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'

const fetcher = async (credentialId: number) => {
  return devopnessApi.cloudProviderCredentials.getCredential(credentialId)
}

const useCredential = (
  credentialId?: number,
  options: SWRConfiguration = {}
) => {
  const { data, error, isValidating, mutate } = useSWR(
    credentialId
      ? [credentialId, `/cloud-provider/${credentialId}`]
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
        () =>
          devopnessApi.cloudProviderCredentials.deleteCredential(credentialId),
        callbackSuccess,
        callbackError
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mutate]
  )

  return {
    credential: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    deleteCredential,
  }
}

export default useCredential
