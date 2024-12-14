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

type DetailsStepFormData = {
  target: OptionProps<VariableTarget>
  key: string
  value: string
  description?: string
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
        title={`
          Use ${label.variables} to store configuration data used on resource ${label.pipelines}
        `}
        subTitle={`
          ${label.variables} are written to its target. ${label.step} commands
          that run in ${label.actions} can read ${label.variables} of its
          resource. If your resource requires multiple ${label.variables} to be
          written to a custom file (e.g.: an ${label.application} \`.env\` file),
          please use "${label.files}" instead.
        `}
      />

      <Label
        value="Key"
        helpValue={`
          The unique key used to identify
          the ${label.variable} on the target.
        `}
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
        helpValue={`
          The value to be assigned to
          this ${label.variable} when deployed
          to its target.
        `}
        role="label"
      />
      <TextArea
        type="text"
        aria-label="value"
        key="value"
        name="value"
        error={formState.errors?.value}
        inputref={register({ required: true })}
        defaultValue={variable?.value ?? undefined}
      />

      <Label
        value="Target"
        helpValue={`
          The target defines how the ${label.variable} key/value
          is accessible. \`Environment variable\` target makes the
          ${label.variable} accessible only by commands in a ${label.step}.
          Other targets may write the ${label.variable} value to files that
          are used by ${label.services} in execution in your ${label.servers},
          such as database services, web servers, etc
        `}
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
        value="Description"
        isOptional
        helpValue={`
          The ${label.variable} description. Useful to
          differentiate between ${label.variables},
          specially when the values are hidden.
        `}
      />
      <TextArea
        type="text"
        key="description"
        name="description"
        placeholder={`Add a description to this ${label.variable}`}
        error={formState.errors?.description}
        defaultValue={variable?.description ?? undefined}
        inputref={register()}
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
