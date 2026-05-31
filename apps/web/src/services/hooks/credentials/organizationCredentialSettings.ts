import { useMemo } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import type { ResourceType } from 'src/constants/resourceTypes'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  organizationId,
  providerCode,
  state,
]: [
  string,
  string,
  (
    string | undefined
  ),
]) =>
  devopnessApi.credentials.getOrganizationCredentialSettings(
    organizationId,
    providerCode,
    state
  )

type UseOrganizationCredentialSettingsProps = {
  organizationId: number | string | undefined
  provider:
    | `${SdkModels.StaticCloudProviderCode}`
    | Omit<string, `${SdkModels.StaticCloudProviderCode}`>
    | undefined
  resourceType?: ResourceType
  state?: Record<string, unknown>
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useOrganizationCredentialSettings({
  organizationId,
  provider,
  resourceType,
  state,
  options = {},
}: UseOrganizationCredentialSettingsProps) {
  // Encode state as base64 JSON if provided
  const encodedState = useMemo(() => {
    if (!state || Object.keys(state).length === 0) return undefined
    try {
      return btoa(JSON.stringify(state))
    } catch {
      return undefined
    }
  }, [
    state,
  ])

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(organizationId) && isDefined(provider), [
      organizationId,
      provider,
      encodedState,
      `/organizations/${organizationId}/credentials/${provider}/settings`,
    ]),
    fetcher,
    options
  )

  const credentialCloudService = useMemo(() => {
    if (!isDefined(resourceType)) return undefined
    if (!data?.data.settings) return undefined

    // Type guard: check if settings is CloudProviderSettings
    const isCloudProviderSettings = (
      settings: SdkModels.ProviderSettings
    ): settings is SdkModels.CloudProviderSettings => {
      return 'cloud_services' in settings
    }

    const settings = data.data.settings
    if (!isCloudProviderSettings(settings)) return undefined

    return settings.cloud_services?.find(
      ({ resource_types }) =>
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

export { useOrganizationCredentialSettings, fetcher }
