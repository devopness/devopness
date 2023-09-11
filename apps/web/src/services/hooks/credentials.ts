import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import type { OptionProps } from 'src/components/Forms'

const fetcher = async (page: number) =>
  devopnessApi.credentials.listCredentials(page)

function useCredentials(
  fetch: boolean = true,
  page?: number,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.CredentialRelation[]>
  >(
    fetch
      ? [
          page,
          `/credentials/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )
  const validCloudProviders = data?.data || []
  const credentialOptions: OptionProps<SdkModels.CredentialRelation>[] =
    validCloudProviders.map((credential) => ({
      value: { ...credential },
      label: credential.name,
    }))

  return {
    data: data,
    credentialAsFormOptions: credentialOptions,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useCredentials
