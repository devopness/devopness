import React from 'react'
import { useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import { Text, Input } from 'src/components/Forms'
import DynamicField from 'src/components/Forms/DynamicField'

interface CredentialStepProps {
  credentials: SdkModels.CloudProviderInputSettings[]
}

enum FieldType {
  integer = 'number',
  string = 'string',
  boolean = 'boolean',
  text = 'text',
}

function CredentialStep({ credentials: settings }: CredentialStepProps) {
  const normalizedSettings = settings.map(
    ({ name, validation, default_value, name_human_readable, sensitive }) => ({
      name,
      sensitive,
      defaultValue: default_value,
      name_human_readable,
      validation: {
        ...validation,
        type: FieldType[validation.type],
      },
    })
  )
  const form = useFormContext()
  const baseCloudProviderURI = new URL(
    path.join('/docs/', '/users/', '/credentials/'),
    process.env.DEVOPNESS_URL_SITE
  )

  const docLink = (csp: 'aws' | 'gcp' | 'digitalocean' | 'default') => {
    // TODO: refactor link's to use 'buildHelpLinkFromUrl', task: https://devopness.atlassian.net/browse/DVN-13585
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
    }
    const cspCredentialInfo =
      cloudProviderLinks[csp] ?? cloudProviderLinks['default']
    const cspCredentialInfoText = `For more information, go to "<a href="${cspCredentialInfo.link}" rel="noopener" target="__blank">${cspCredentialInfo.label}</a>" documentation.`
    return cspCredentialInfoText
  }
  return (
    <>
      <Text
        title="Enter your credentials"
        subTitle={`
          It’s critical that your credential key have the permissions
          to create instances, otherwise Devopness will be unable to add new Servers. ${docLink(
            form.watch('provider_code')?.value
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
        inputref={form.register({ required: true })}
        error={form.errors?.name}
      />
      {normalizedSettings?.map(
        ({
          name,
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
            form={form}
            error={form.errors[name]}
            label={{ value: name_human_readable }}
          />
        )
      )}
    </>
  )
}

export { CredentialStep }
