import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { Label, Select, Text, OptionProps } from 'src/components/Forms'

interface TargetStepProps {
  resource: string | undefined
  targetOptions: OptionProps[]
  loadingOptions: boolean
  readOnlyInformation: boolean
}

const TargetStep = ({
  resource,
  targetOptions,
  loadingOptions,
  readOnlyInformation,
}: TargetStepProps) => {
  const { formState, control, watch } = useFormContext()

  const watchTarget = watch('target')

  return (
    <>
      <Text
        title={`Manage variables of your ${resource ?? 'resource'}`}
        subTitle="Choose a variable target to set where the change will be done."
      />
      <Label value="Target" role="label" />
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
    </>
  )
}

export default TargetStep
