import React, { useEffect } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Input } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import type { OptionProps } from 'src/components/Forms'
import { Label, Select, Text, TextArea } from 'src/components/Forms'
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
  hidden: OptionProps<boolean>
}

const VISIBILITY_OPTIONS = [
  {
    label: 'Visible',
    value: false,
  },
  {
    label: 'Hidden',
    value: true,
  },
] as const satisfies NonNullable<DetailsStepFormData['hidden']>[]

function DetailsStep({
  variable,
  targetOptions,
  isLoadingOptions,
}: DetailsStepProps) {
  const { clearErrors, formState, control, getValues, register, setValue } =
    useFormContext<DetailsStepFormData>()

  const targetSelected = isDefined(variable)
    ? targetOptions.find((option) => option.value === variable.target)
    : undefined
  const targetDefaultValue = isDefined(variable)
    ? (targetSelected ?? null)
    : (targetSelected ?? targetOptions[0] ?? null)

  useEffect(() => {
    if (isDefined(variable)) return
    if (targetOptions.length !== 1) return

    const currentTarget = getValues('target')
    if (isDefined(currentTarget)) return

    clearErrors('target')
    setValue('target', targetOptions[0])
  }, [
    clearErrors,
    getValues,
    setValue,
    targetOptions,
    variable,
  ])

  return (
    <>
      <Text
        title={`
          Use ${label.variables} to store configuration data used on resource ${label.pipelines}
        `}
        subTitle={`
          ${label.variables} are key/value pairs written to a "target"
          and accessible by ${label.step} commands.
          If a resource requires multiple ${label.variables} to be written to a
          custom file (e.g.: an ${label.application} \`.env\` file), please use
          "${label.files}" instead.
        `}
      />

      <Label
        value="Key"
        helpValue={`
          The ${label.variable} name, a unique key
          to identify the ${label.variable}
        `}
      />
      <Input
        type="text"
        aria-label="key"
        key="key"
        name="key"
        error={formState.errors?.key}
        ref={register({
          required: true,
        })}
        defaultValue={variable?.key}
      />

      <Label
        value="Value"
        helpValue={`
          The value assigned to this ${label.variable}
        `}
      />
      <TextArea
        type="text"
        aria-label="value"
        key="value"
        name="value"
        error={formState.errors?.value}
        inputref={register({
          required: true,
        })}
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
        rules={{
          required: true,
        }}
        defaultValue={targetDefaultValue}
      />

      <Label
        value="Visibility"
        helpValue={`
          The ${label.variable} value visibility in the action logs.
        `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={VISIBILITY_OPTIONS}
            error={formState.errors?.hidden}
            {...controllerProps}
          />
        )}
        aria-label="hidden"
        key="hidden"
        name="hidden"
        placeholder="Select..."
        rules={{
          required: true,
        }}
        defaultValue={
          VISIBILITY_OPTIONS.find(({ value }) => variable?.hidden === value) ??
          VISIBILITY_OPTIONS[0]
        }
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
export { DetailsStep, VISIBILITY_OPTIONS }
