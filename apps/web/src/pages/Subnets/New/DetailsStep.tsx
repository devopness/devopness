import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { addNetworkImage } from '.'
import { Img } from './styled'
import type { OptionProps } from 'src/components/Forms'
import { Input, Text, Label, Illustration, Select } from 'src/components/Forms'

function DetailsStep() {
  const { register, formState, control } = useFormContext()
  const typeOptions: OptionProps[] = [
    {
      label: 'Public',
      value: 'public',
    },
    {
      label: 'Private',
      value: 'private',
    },
  ]
  return (
    <>
      <Text
        title="Details"
        subTitle="Provide details for your network. The name can be edit at a later."
      />

      <Illustration>
        <Img src={addNetworkImage} />
      </Illustration>

      <Label value="Name" />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder="My subnet"
        error={formState.errors?.name}
        inputref={register({ required: true })}
      />

      <Label value="Type " />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={typeOptions}
            error={formState.errors?.type}
            {...controllerProps}
          />
        )}
        key="type"
        name="type"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export { DetailsStep }
