import React from 'react'
import { Text, Input } from 'src/components/Forms'
import { useFormContext } from 'react-hook-form'
import DynamicField from 'src/components/Forms/DynamicField'
import { SdkModels } from '@devopness/sdk-js'

interface CredentialStepProps {
  credentials: SdkModels.CloudProviderProperty[]
}

enum FieldType {
  integer = 'number',
  string = 'string',
  boolean = 'boolean',
  text = 'text',
}

const CredentialStep = ({ credentials: settings }: CredentialStepProps) => {
  const normalizedSettings = settings.map(
    ({ name, validation, default_value, name_human_readable }) => ({
      name,
      defaultValue: default_value,
      name_human_readable,
      validation: {
        ...validation,
        type: FieldType[validation.type],
      },
    })
  )
  const form = useFormContext()
  return (
    <>
      <Text
        title="Enter your credentials"
        subTitle={`
          It’s critical that your credential key have the permissions
          to create instances, otherwise Devopness will be unable to add new Servers.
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
        ({ name, defaultValue, validation, name_human_readable }) => {
          return (
            <DynamicField
              defaultValue={defaultValue}
              validation={validation}
              key={name}
              name={name}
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
