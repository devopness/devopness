import type { ApiResponse, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

type Fetcher = (
  _key: string,
  applicationId: number
) => Promise<ApiResponse<SdkModels.Repository>>
const fetcher: Fetcher = async (_key: string, applicationId: number) => {
  const responseApplication = await devopnessApi.applications.getApplication(
    applicationId
  )
  const sourceProviderId = responseApplication.data.source_provider.id
  const repositoryName = responseApplication.data.repository_name
  const repositoryOwner = responseApplication.data.repository_owner

  const responseRepository =
    await devopnessApi.sourceProviders.repositories.getSourceProviderRepository(
      repositoryName,
      repositoryOwner,
      sourceProviderId
    )
  return responseRepository
}

const useRepository = (
  applicationId: number | null | undefined,
  page: number | null,
  options: SWRConfiguration = {}
) => {
  const { data, error } = useSWR<ApiResponse<SdkModels.Repository>>(
    () =>
      applicationId && page
        ? [
            `/applications/${applicationId}/repositories`,
            applicationId,
            page,
          ]
        : null,
    fetcher,
    options
  )

  return {
    data: data?.data,
    isLoading: !error && !data,
  }
}

export default useRepository
