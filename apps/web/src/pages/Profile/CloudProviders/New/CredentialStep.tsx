import React from 'react'
import type { UseFormMethods } from 'react-hook-form'
import { useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { ProviderStepFormData } from './ProviderStep'
import { Text, Input } from 'src/components/Forms'
import DynamicField from 'src/components/Forms/DynamicField'
import { isObjectKeyValidator } from 'src/utils/type-guards'

interface CredentialStepProps {
  credentials: SdkModels.CloudProviderInputSettings[]
}

enum FieldType {
  integer = 'number',
  string = 'string',
  boolean = 'boolean',
  text = 'text',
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
}

type CredentialStepFormData = {
  name: string
}

const buildDocLink = (
  csp:
    | `${SdkModels.CloudProviderCode}`
    | Omit<string, `${SdkModels.CloudProviderCode}`>
) => {
  // TODO: refactor links to use 'buildHelpLinkFromUrl', task: https://devopness.atlassian.net/browse/DVN-13585
  const baseCloudProviderURI = new URL(
    path.join('/', 'docs', 'users', 'credentials'),
    process.env.DEVOPNESS_URL_SITE
  )
  const cloudProviderLinks = {
    aws: {
      link: new URL('add-aws-credential', baseCloudProviderURI),
      label: 'Add AWS Credential',
    },
    gcp: {
      link: new URL('add-gcp-credential', baseCloudProviderURI),
      label: 'Add Google Cloud Platform Credential',
    },
    digitalocean: {
      link: new URL('add-digitalocean-credential', baseCloudProviderURI),
      label: 'Add DigitalOcean Credential',
    },
    default: {
      link: new URL('add-credential', baseCloudProviderURI),
      label: 'Add a Cloud Provider Credential',
    },
  } as const satisfies Record<
    `${SdkModels.CloudProviderCode}` | 'default',
    { link: URL; label: string }
  >

  const cspCredentialInfo =
    (isObjectKeyValidator(cloudProviderLinks)(csp) &&
      cloudProviderLinks[csp]) ||
    cloudProviderLinks['default']
  return `For more information, go to "<a href="${cspCredentialInfo.link}" rel="noopener" target="__blank">
    ${cspCredentialInfo.label}
  </a>" documentation.`
}

function CredentialStep({ credentials: settings }: CredentialStepProps) {
  const normalizedSettings = settings.map(
    ({ name, validation, default_value, name_human_readable, sensitive }) => ({
      name,
      sensitive,
      defaultValue: default_value,
      name_human_readable,
      placeholder: PLACEHOLDERS_BY_FIELD_NAME[name],
      validation: {
        ...validation,
        type: FieldType[validation.type],
      },
    })
  )
  const formMethods = useFormContext<
    // Depends on CredentialStepFormData to build help link
    ProviderStepFormData & CredentialStepFormData
  >()
  // Useful to avoid type validation in DynamicField,
  // as its used to generate form fields based on API
  // data and cannot be validated at the type level
  const genericFormMethods = formMethods as unknown as UseFormMethods

  return (
    <>
      <Text
        title="Enter your credentials"
        subTitle={`
          It’s critical that your credential key have the permissions
          to create instances, otherwise Devopness will be unable to add new Servers. ${buildDocLink(
            formMethods.watch('cloud_provider_code')?.value
          )}
        `}
      />
      <Input
        label={{
          value: 'Name',
          help: true,
          helpValue: 'A name to easily identify your credential',
        }}
        key="name"
        name="name"
        type="text"
        placeholder="Company X cloud provider key"
        inputref={formMethods.register({ required: true })}
        error={formMethods.errors?.name}
      />
      {normalizedSettings?.map(
        ({
          name,
          placeholder,
          defaultValue,
          validation,
          name_human_readable,
          sensitive,
        }) => (
          <DynamicField
            defaultValue={defaultValue}
            validation={validation}
            key={name}
            name={name}
            sensitive={sensitive}
            form={genericFormMethods}
            error={genericFormMethods.errors[name]}
            label={{ value: name_human_readable }}
            placeholder={placeholder}
          />
        )
      )}
    </>
  )
}

export type { CredentialStepFormData }
export { CredentialStep }
