import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { OptionProps } from 'src/components/Forms'
import { Input, Label, Select, Text, TextArea } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { useVariable } from 'src/services/hooks/variables'
import { isDefined } from 'src/utils/type-guards'

interface DetailsStepProps {
  variable: ReturnType<typeof useVariable>['data']
  targetOptions: OptionProps[]
  isLoadingOptions: boolean
}

type VariableTarget = SdkModels.VariableTarget

interface DetailsStepFormData {
  target: OptionProps<VariableTarget>
  configurationFile?: OptionProps<VariableTarget>
  key: string
  value: string
}

function DetailsStep({
  variable,
  targetOptions,
  isLoadingOptions,
}: DetailsStepProps) {
  const { formState, control, register } = useFormContext<DetailsStepFormData>()

  const targetSelected = isDefined(variable)
    ? targetOptions.find((option) => option.value === variable.target)
    : undefined

  return (
    <>
      <Text
        title={`${label.variable} details"`}
        subTitle={`Provide details for your ${label.variable}`}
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
            isLoading={isLoadingOptions}
            error={formState.errors?.target}
            {...controllerProps}
            readOnly={isDefined(variable)}
          />
        )}
        aria-label="target"
        key="target"
        name="target"
        placeholder="Select..."
        rules={{ required: true }}
        defaultValue={targetSelected}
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
        defaultValue={variable?.key}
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
        defaultValue={variable?.value}
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
