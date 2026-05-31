import path from 'path'
import { useMemo, useState } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Input } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import { Text } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import NavigationLink from 'src/components/NavigationLink'
import { ToggleContentButton } from 'src/components/ToggleContent'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useCredential } from 'src/services/hooks/credentials'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

import { DynamicFieldRenderer } from '../../components/DynamicFieldRenderer'
import type { ProviderStepFormData } from '../ProviderStep'

interface CredentialStepProps {
  credential: ReturnType<typeof useCredential>['data']
  settings: SdkModels.ProviderInputSettings[]
}

/** TODO: Remove this mapper when API includes this field in listStaticCloudProviderOptions
 *
 * @see {@link https://api-docs.devopness.com/#tag/Static-Data-Cloud-Provider-Options/operation/listStaticCloudProviderOptions listStaticCloudProviderOptions}
 * @see {@link https://github.com/devopness/devopness/blob/main/packages/sdks/javascript/src/api/generated/models/cloud-provider-input-settings.ts#L22 CloudProviderInputSettings}
 **/
const PLACEHOLDERS_BY_FIELD_NAME: Record<string, string | undefined> = {
  access_key: 'AKIAUGFV6SGEZI72OFH3',
  secret: 'lIzPyIPQ1WpaPFJuzfqq+gTjRxlMme9rOW5cMAkI',
  api_token: '77e027c7447f468068a7d4fea41e7149a75a94088082c66fcf555de3977f69d3',
  service_account_key: 'Paste here the credentials JSON file contents',
  client_id: 'efd211ec-0f28-4175-81ef-6d36e1cd1830',
  client_secret: 'uOC8Q~K-EDSnK~oNQ1X1H.GXjTA2H0HgAIh7Ec~_',
  subscription_id: 'ff5b19ee-af22-4a0f-a4f6-885705ed1602',
  tenant_id: 'f0110a0d-19ca-4716-a894-e4479eb1b264',
}

type CredentialStepFormData = {
  name: string
}

function DocLink({
  cloudProviderCode,
}: {
  cloudProviderCode:
    | `${SdkModels.CloudProviderCode}`
    | Omit<string, `${SdkModels.CloudProviderCode}`>
    | undefined
}) {
  // TODO: refactor links to use 'buildHelpLinkFromUrl', task: https://devopness.atlassian.net/browse/DVN-13585
  const baseCloudProviderURI = new URL(
    path.join('/', 'docs', 'credentials'),
    import.meta.env.VITE_DEVOPNESS_URL_SITE
  )

  const cloudProviderLinks = {
    aws: {
      articleName: 'add-aws-credential',
      label: 'Add AWS Credential',
    },
    gcp: {
      articleName: 'add-gcp-credential',
      label: 'Add Google Cloud Platform Credential',
    },
    digitalocean: {
      articleName: 'add-digitalocean-credential',
      label: 'Add DigitalOcean Credential',
    },
    azure: {
      articleName: 'add-azure-credential',
      label: 'Add Microsoft Azure Credential',
    },
    hetzner: {
      articleName: 'add-hetzner-credential',
      label: 'Add Hetzner Credential',
    },
    default: {
      articleName: 'add-credential',
      label: 'Add a Cloud Provider Credential',
    },
  } as const satisfies Record<
    // TODO: remove hardcoded 'hetzner' after SDK is updated
    `${SdkModels.CloudProviderCode}` | 'hetzner' | 'default',
    { articleName: string; label: string }
  >

  const cspCredentialInfo =
    (isDefined(cloudProviderCode) &&
      isObjectKeyValidator(cloudProviderLinks)(cloudProviderCode) &&
      cloudProviderLinks[cloudProviderCode]) ||
    cloudProviderLinks['default']

  const helpLinkHref = new URL(
    path.join(baseCloudProviderURI.pathname, cspCredentialInfo.articleName),
    baseCloudProviderURI.origin
  ).href

  return (
    <NavigationLink
      isExternalUrl
      to={helpLinkHref}
      style={{
        display: 'inline',
        marginRight: 0,
      }}
    >
      {cspCredentialInfo.label}
    </NavigationLink>
  )
}

function CredentialStep({ credential, settings }: CredentialStepProps) {
  const formMethods = useFormContext<
    ProviderStepFormData & CredentialStepFormData
  >()

  const { provider: providerDataFromForm } =
    useFormValues<ProviderStepFormData>()
  // Prioritize the credential prop as the source of truth for provider labels in edit mode
  // to avoid UI flickers or 'undefined' values while form state is synchronizing.
  const provider = credential
    ? {
        value: credential.provider.code,
        label: credential.provider.code_human_readable,
      }
    : providerDataFromForm

  const [
    showSettingsEditWarningMessage,
    setShowSettingsEditWarningMessage,
  ] = useState(false)

  /**
   * Default name for new credentials using the format:
   * {provider}-YYYY-MM-DD-HH-mm (e.g. aws-2024-03-20-13-21)
   *
   * Updates whenever provider changes to help users maintain consistent naming
   * across different cloud providers.
   */
  const defaultCredentialName = useMemo(() => {
    const timestamp = new Date()
      .toISOString()
      .slice(0, 16)
      .replace('T', '-')
      .replace(':', '-')
    const providerName = provider?.value || 'csp'
    return `${providerName}-${timestamp}`
  }, [
    provider,
  ])

  return (
    <>
      <Text
        title={`Configure your ${provider?.label} credential for secure access`}
        subTitle={
          <>
            Configure the necessary details for secure and accurate integration
            with {provider?.label}. For more information, go to{' '}
            <DocLink cloudProviderCode={provider?.value} /> documentation.
          </>
        }
      />

      <ConditionalComponent condition={isDefined(credential)}>
        <ToggleContentButton
          showContent={showSettingsEditWarningMessage}
          hideContentProps={{
            text: `overwrite ${label.credential} settings`,
          }}
          revealContentProps={{
            text: `overwrite ${label.credential} settings`,
          }}
          onClick={() => {
            setShowSettingsEditWarningMessage((previousValue) => !previousValue)
          }}
          style={{
            paddingTop: '1rem',
          }}
        />
      </ConditionalComponent>

      <ConditionalComponent condition={showSettingsEditWarningMessage}>
        <div
          style={{
            paddingTop: '1rem',
          }}
        >
          <ReviewContentComponent
            icon="cloudWarning"
            iconColor={getColor('amber.500')}
            backgroundColor={getColor('amber.150')}
            prefix="WARNING:"
            content={`
              Editing these ${label.credential} settings will overwrite the current configuration, potentially disrupting access to cloud services and existing resources.
              Be certain of the changes before proceeding.
            `}
          />
        </div>
      </ConditionalComponent>

      <ConditionalComponent
        condition={!isDefined(credential) || showSettingsEditWarningMessage}
      >
        <DynamicFieldRenderer
          inputSettings={settings}
          placeholdersByFieldName={PLACEHOLDERS_BY_FIELD_NAME}
        />
      </ConditionalComponent>

      {/* Stable key prevents React from unmounting input when neighboring fields update */}
      <Input
        labelProps={{
          value: 'Name',
          helpValue: 'A name to easily identify your credential',
        }}
        key={credential ? `edit-${credential.id}` : defaultCredentialName}
        name="name"
        type="text"
        autoComplete="off"
        ref={formMethods.register({
          required: true,
        })}
        error={formMethods.errors?.name}
        defaultValue={credential?.name ?? defaultCredentialName}
      />
    </>
  )
}

export { CredentialStep }
export type { CredentialStepFormData }
