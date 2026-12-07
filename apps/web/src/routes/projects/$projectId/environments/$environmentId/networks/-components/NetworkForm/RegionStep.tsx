import React from 'react'
import { Controller, useFormContext } from 'react-hook-form-v7'
import {
  Label,
  FormText,
  Illustration,
  Select,
  type OptionProps,
} from '@devopness/ui-react'

import { addNetworkImage } from './index'
import { Img } from './styled'

type RegionStepFormData = {
  region?: OptionProps<string> | null
  zone?: OptionProps<string> | null
}

type RegionStepInput = {
  id: string
  label: string
  key: keyof RegionStepFormData
  initialValue?: OptionProps<string>
  options: OptionProps<string>[]
}

type RegionStepProps = {
  inputs: RegionStepInput[]
}

function RegionStep({ inputs }: RegionStepProps) {
  const { control } = useFormContext<RegionStepFormData>()

  return (
    <>
      <FormText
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
            render={({ field, fieldState }) => (
              <Select
                options={options}
                error={fieldState.error}
                isReadOnly={!!initialValue}
                {...field}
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
export type { RegionStepFormData, RegionStepInput }
