import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { OptionProps } from 'src/components/Forms'
import { Input, Label, Select, Text } from 'src/components/Forms'

interface VariableDetailsStepProps {
  targetOptions: OptionProps[]
  loadingOptions: boolean
  readOnlyInformation: boolean
}

type VariableTarget = SdkModels.VariableTarget
interface VariableDetailsStepFormData {
  target: OptionProps<VariableTarget>
  configurationFile?: OptionProps<VariableTarget>
  key: string
  value: string
}

function VariableDetailsStep<FormData extends VariableDetailsStepFormData>({
  targetOptions,
  loadingOptions,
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

export type { VariableDetailsStepFormData }
export { VariableDetailsStep }
