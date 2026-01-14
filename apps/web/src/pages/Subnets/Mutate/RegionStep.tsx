import { Label } from '@devopness/ui-react'
import { useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import type { OptionProps } from 'src/components/Forms'
import { Illustration, Select, Text } from 'src/components/Forms'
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    watchRegion,
  ])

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
              required: options.length > 0,
            }}
            defaultValue={initialValue || null}
          />
        </>
      ))}
    </>
  )
}

export { RegionStep }
