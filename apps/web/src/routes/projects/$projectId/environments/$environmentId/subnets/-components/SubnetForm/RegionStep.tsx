import React, { useEffect } from 'react'
import {
  Label,
  FormText,
  Illustration,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { Controller, useFormContext, useWatch } from 'react-hook-form-v7'

import { addSubnetImage } from '.'
import { Img } from './styled'

type RegionStepFormData = {
  region?: OptionProps<string> | null
  zone?: OptionProps<string> | null
}

type RegionStepProps = {
  inputs: {
    id: string
    label: string
    key: keyof RegionStepFormData
    initialValue?: OptionProps<string>
    options: OptionProps<string>[]
  }[]
}
function RegionStep({ inputs }: RegionStepProps) {
  const { control, setValue } = useFormContext<RegionStepFormData>()
  const watchRegion = useWatch({ control, name: 'region' })

  useEffect(() => {
    setValue('zone', null)
  }, [setValue, watchRegion])

  return (
    <>
      <FormText
        title="Choose a region"
        subTitle="Set the geographical location to create your VPC."
      />

      <Illustration>
        <Img src={addSubnetImage} />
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
              required: options.length > 0,
            }}
            defaultValue={initialValue || null}
          />
        </React.Fragment>
      ))}
    </>
  )
}

export { RegionStep }
