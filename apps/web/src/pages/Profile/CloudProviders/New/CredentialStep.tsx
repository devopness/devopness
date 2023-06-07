import React from 'react'
import { useFormContext } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { Text, Input } from 'src/components/Forms'
import DynamicField from 'src/components/Forms/DynamicField'

interface CredentialStepProps {
  credentials: SdkModels.CloudProviderCredentialSettings[]
}

enum FieldType {
  integer = 'number',
  string = 'string',
  boolean = 'boolean',
  text = 'text',
}

const CredentialStep = ({ credentials: settings }: CredentialStepProps) => {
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

  const docLink = (csp: 'aws' | 'gcp' | 'default') => {
    const text = {
      aws: `For more information, go to "<a href="https://www.devopness.com/docs/cloud-provider-credentials/add-cloud-provider-credential-aws/" rel="noopener" target="__blank">Add AWS Credential</a>" documentation.`,
      gcp: `For more information, go to "<a href="https://www.devopness.com/docs/cloud-provider-credentials/add-cloud-provider-credential-gcp/" rel="noopener" target="__blank">Add Google Cloud Platform Credential</a>" documentation.`,
      default: '',
    }
    return text[csp] ?? text['default']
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
        }) => {
          return (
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
        }
      )}
    </>
  )
}

export default CredentialStep
