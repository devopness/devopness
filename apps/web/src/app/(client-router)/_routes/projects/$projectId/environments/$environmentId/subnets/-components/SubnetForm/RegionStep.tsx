import React, { useEffect } from 'react'
import { Label, FormText as Text, Illustration } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import type { OptionProps } from 'src/components/Forms'
import { Select } from 'src/components/Forms'

import { addSubnetImage } from '.'
import { Img } from './styled'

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
  const { control, formState, setValue, watch } = useFormContext()
  const watchRegion = watch('region')

  useEffect(() => {
    setValue('zone', null)
  }, [watchRegion])

  return (
    <>
      <Text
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
