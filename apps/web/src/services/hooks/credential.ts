import { ApiResponse } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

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

  const modify = {
    delete: async (
      projectId?: number,
      callback?: (response: ApiResponse<void>) => void
    ) => {
      if (!projectId) return
      try {
        const response =
          await devopnessApi.cloudProviderCredentials.deleteCredential(
            projectId
          )
        mutate()
        return callback && callback(response)
      } catch (error) {
        throw error
      }
    },
  }

  return {
    credential: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
    modify,
  }
}

export default useCredential
