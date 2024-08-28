import type { SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../../../devopness/api'
import type { OptionProps } from 'src/components/Forms'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async (
  cloudProviderServiceCode: SdkModels.CloudProviderServiceCode
) =>
  devopnessApi.static.cloudProviderServices.getStaticCloudProviderService(
    cloudProviderServiceCode
  )

/**
 * @deprecated use hook `useCredentialSettings().credentialCloudService` instead
 *
 * @see src/services/hooks/credentials/credentialSettings.ts:useCredentialSettings
 * @see src/pages/Servers/New/Forms/ProviderServerOS.tsx
 * @see src/pages/Servers/New/Forms/ProviderProvisionSettingsForm.tsx
 * @see {@link https://devopness.atlassian.net/browse/DVN-9971 | DVN-9971}
 */
function useStaticCloudProviderServices(
  cloudProviderServiceCode:
    | `${SdkModels.CloudProviderServiceCode}`
    | Omit<string, `${SdkModels.CloudProviderServiceCode}`>
    | undefined,
  key = 'static/cloud-providers-services',
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(Boolean(cloudProviderServiceCode), [
      cloudProviderServiceCode,
      key,
    ]),
    fetcher,
    options
  )
  const regionOptions: OptionProps[] =
    data?.data?.regions?.map(({ code, name }) => ({
      value: code,
      label: name,
    })) || []

  return {
    data: data,
    isLoading: !data && !error && isValidating,
    isError: error,
    regionAsFormOptions: regionOptions,
  }
}

export { useStaticCloudProviderServices }
