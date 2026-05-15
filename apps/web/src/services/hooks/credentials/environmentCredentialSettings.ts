import { useMemo } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import type { ResourceType } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  environmentId,
  providerCode,
]: [
  number,
  string,
  string?,
]) =>
  devopnessApi.credentials.getEnvironmentCredentialSettings(
    environmentId,
    providerCode
  )

type UseEnvironmentCredentialSettingsProps = {
  environmentId: number | undefined
  provider:
    | `${SdkModels.StaticCloudProviderCode}`
    | Omit<string, `${SdkModels.StaticCloudProviderCode}`>
    | undefined
  resourceType?: ResourceType
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useEnvironmentCredentialSettings({
  environmentId,
  provider,
  resourceType,
  options = {},
}: UseEnvironmentCredentialSettingsProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(environmentId) && isDefined(provider), [
      environmentId,
      provider,
      `/environments/${environmentId}/credentials/${provider}/settings`,
    ]),
    fetcher,
    options
  )

  const credentialCloudService = useMemo(() => {
    if (!isDefined(resourceType)) return undefined

    return data?.data.settings.cloud_services?.find(
      ({ resource_types }: SdkModels.CloudProviderService) =>
        !!resource_types?.some(
          ({
            devopness_resource_type,
          }: SdkModels.CloudProviderServiceResourceType) =>
            devopness_resource_type === resourceType
        )
    )
  }, [
    data,
    resourceType,
  ])

  return {
    credentialCloudService,
    data: data?.data,
    isLoading: !error && !data && isValidating,
    isError: error,
    isValidating,
  }
}

export { useEnvironmentCredentialSettings, fetcher }
