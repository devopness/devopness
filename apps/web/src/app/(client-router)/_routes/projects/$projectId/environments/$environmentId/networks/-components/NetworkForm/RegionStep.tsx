import React from 'react'
import type { OptionProps } from '@components/Forms'
import { Label, Select } from '@components/Forms'
import { Controller, useFormContext } from 'react-hook-form'
import { FormText as Text, Illustration } from '@devopness/ui-react'

import { addNetworkImage } from './index'
import { Img } from './styled'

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
        <React.Fragment key={id}>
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
            name={key}
            rules={{
              required: true,
            }}
            defaultValue={initialValue || null}
          />
        </React.Fragment>
      ))}
    </>
  )
}

export { RegionStep }
export type { RegionStepFormData }
