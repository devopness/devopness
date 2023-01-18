import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { Input, Label, OptionProps, Select, Text } from 'src/components/Forms'

interface TargetStepProps {
  resource: string | undefined
  configFileOptions: OptionProps[]
}

const VariableStep = ({ resource, configFileOptions }: TargetStepProps) => {
  const { formState, control, watch, register } = useFormContext()

  const watchTarget = watch('target')?.value

  const handleTitle = () => {
    if (watchTarget === SdkModels.VariableTarget.ResourceConfigFile) {
      return `Configuration file variable management`
    }

    return 'Operating system environment variable'
  }

  const handleSubTitle = () => {
    if (watchTarget === SdkModels.VariableTarget.ResourceConfigFile) {
      return `Define a single variable from a configuration file of your ${
        resource ?? 'resource'
      }.`
    }

    return `Set a variable for limited use during the deploy runtime of your ${
      resource ?? 'resource'
    }.`
  }

  return (
    <>
      <Text title={handleTitle()} subTitle={handleSubTitle()} />

      {watchTarget === SdkModels.VariableTarget.ResourceConfigFile && (
        <>
          <Label value="Configuration file" role="label" />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={configFileOptions}
                error={formState.errors?.target}
                {...controllerProps}
              />
            )}
            aria-label="configuration_file"
            key="configuration_file"
            name="configuration_file"
            placeholder="Select..."
            rules={{ required: true }}
            defaultValue={null}
          />
        </>
      )}

      <Label value="Key" role="label" />
      <Input
        type="text"
        aria-label="key"
        key="key"
        name="key"
        error={formState.errors?.key}
        inputref={register({ required: true })}
      />

      <Label value="Value" role="label" />
      <Input
        type="text"
        aria-label="value"
        key="value"
        name="value"
        error={formState.errors?.value}
        inputref={register({ required: true })}
      />
    </>
  )
}

export default VariableStep
