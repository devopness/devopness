import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { Input, Label, OptionProps, Select, Text } from 'src/components/Forms'

interface TargetStepProps {
  resource: string | undefined
  configFileOptions: OptionProps[]
  configFileDefault?: OptionProps | null | undefined
  readOnlyInformation: boolean
}

const VariableStep = ({
  resource,
  configFileOptions,
  configFileDefault,
  readOnlyInformation,
}: TargetStepProps) => {
  const { formState, control, watch, register } = useFormContext()

  const watchTarget = watch('target')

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

      {watchTarget?.value === SdkModels.VariableTarget.ResourceConfigFile && (
        <>
          <Label value="Configuration file" role="label" />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={configFileOptions}
                error={formState.errors?.configurationFile}
                isLoading={!configFileOptions.length}
                {...controllerProps}
                readOnly={readOnlyInformation}
              />
            )}
            aria-label="configurationFile"
            key="configurationFile"
            name="configurationFile"
            placeholder="Select..."
            rules={{ required: true }}
            defaultValue={configFileDefault ?? undefined}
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
        readOnly={readOnlyInformation}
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
