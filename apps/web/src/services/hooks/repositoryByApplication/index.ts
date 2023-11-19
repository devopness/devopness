import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (_key: string, applicationId: number) => {
  const responseApplication = await devopnessApi.applications.getApplication(
    applicationId
  )
  const sourceProviderId = responseApplication.data.source_provider.id
  const repositoryName = responseApplication.data.repository_name
  const repositoryOwner = responseApplication.data.repository_owner

  return devopnessApi.sourceProviders.repositories.getSourceProviderRepository(
    repositoryName,
    repositoryOwner,
    sourceProviderId
  )
}

const useRepositoryByApplication = (
  applicationId: number | null | undefined,
  page: number | null,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const { data, error } = useSWR<Awaited<ReturnType<typeof fetcher>>>(
    () =>
      applicationId && page
        ? [
            `/applications/${applicationId}/repository`,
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

export { useRepositoryByApplication }
