import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { addNetworkImage } from '.'
import { Img } from './styled'
import type { OptionProps } from 'src/components/Forms'
import { Select, Label, Text, Illustration } from 'src/components/Forms'

type RegionStepFormData = {
  region: OptionProps<string>
  zone?: OptionProps<string>
}

type RegionStepProps = {
  inputs: {
    id: string
    label: string
    key: string
    initialValue?: OptionProps
    options: OptionProps[]
  }[]
}

function RegionStep({ inputs }: RegionStepProps) {
  const { control, formState } = useFormContext()

  return (
    <>
      <Text
        title="Choose a region"
        subTitle="Set the geographical location to create your VPC."
      />

      <Illustration>
        <Img src={addNetworkImage} />
      </Illustration>

      {inputs.map(({ id, label, options, key, initialValue }) => (
        <>
          <Label value={label} />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={options}
                error={formState.errors ? formState.errors[key] : null}
                readOnly={!!initialValue}
                {...controllerProps}
              />
            )}
            key={id}
            name={key}
            rules={{
              required: true,
            }}
            defaultValue={initialValue || null}
          />
        </>
      ))}
    </>
  )
}

export type { RegionStepFormData }
export { RegionStep }
