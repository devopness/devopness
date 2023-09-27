import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import type { OptionProps } from 'src/components/Forms'
import { TextArea, Input, Label, Select, Text } from 'src/components/Forms'

interface VariableDetailsStepProps {
  targetOptions: OptionProps[]
  configFileOptions: OptionProps[]
  loadingOptions: boolean
  configFileDefault?: OptionProps | null | undefined
  readOnlyInformation: boolean
}

interface VariableDetailsStepFormData {
  target: OptionProps<SdkModels.VariableTarget>
  configurationFile?: OptionProps<SdkModels.VariableTarget>
  key: string
  value: string
}

function VariableDetailsStep<FormData extends VariableDetailsStepFormData>({
  targetOptions,
  loadingOptions,
  configFileOptions,
  configFileDefault,
  readOnlyInformation,
}: VariableDetailsStepProps) {
  const { formState, control, watch, register } = useFormContext<FormData>()

  const watchTarget = watch('target') as
    | VariableDetailsStepFormData['target']
    | undefined

  return (
    <>
      <Text
        title="Variable details"
        subTitle="Provide details for your variable"
      />

      <Label
        value="Target"
        role="label"
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={targetOptions}
            isLoading={loadingOptions}
            error={formState.errors?.target}
            {...controllerProps}
            value={watchTarget}
            readOnly={readOnlyInformation}
          />
        )}
        aria-label="target"
        key="target"
        name="target"
        placeholder="Select..."
        rules={{ required: true }}
        defaultValue={null}
      />

      {watchTarget?.value === SdkModels.VariableTarget.ResourceConfigFile && (
        <>
          <Label
            value="Configuration file"
            role="label"
          />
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

      <Label
        value="Key"
        role="label"
      />
      <Input
        type="text"
        aria-label="key"
        key="key"
        name="key"
        error={formState.errors?.key}
        inputref={register({ required: true })}
        readOnly={readOnlyInformation}
      />

      <Label
        value="Value"
        role="label"
      />
      <TextArea
        type="text"
        aria-label="value"
        key="value"
        name="value"
        error={formState.errors?.value}
        inputref={register({ required: true })}
        placeholder={`var_1: "example1"\nvar_2: "example2"\nvar_3: "example3"`}
      />
    </>
  )
}

export type { VariableDetailsStepFormData }
export { VariableDetailsStep }
