import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { addNetworkImage } from '.'
import { Img } from './styled'
import type { OptionProps } from 'src/components/Forms'
import { Select, Text, Label, Illustration } from 'src/components/Forms'

type CloudProviderStep = {
  credentialsOptions: OptionProps[] | undefined
}
function CloudProviderStep({ credentialsOptions }: CloudProviderStep) {
  const { control, formState } = useFormContext()

  return (
    <>
      <Text
        title="Create a new Subnet"
        subTitle="Create custom Virtual Private Clouds (VPCs)"
      />

      <Illustration>
        <Img src={addNetworkImage} />
      </Illustration>

      <Label value="Cloud Provider" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={[]}
            error={formState.errors?.cloudProvider}
            readOnly
            {...controllerProps}
          />
        )}
        key="cloudProvider"
        name="cloudProvider"
        rules={{ required: true }}
        defaultValue={null}
      />
      <Label value="Credential" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={credentialsOptions || []}
            error={formState.errors?.credentials}
            readOnly={!credentialsOptions}
            {...controllerProps}
          />
        )}
        key="credential"
        name="credential"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export { CloudProviderStep }
