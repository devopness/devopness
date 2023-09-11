import React from 'react'
import { useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { addNetworkImage } from '.'
import { Img } from './styled'
import { Input, Text, Label, Illustration } from 'src/components/Forms'
import ConditionalComponent from 'src/helpers/ConditionalComponent'

type DetailsStepProps = {
  inputSettings: SdkModels.CloudProviderInputSettings[] | undefined
}
function DetailsStep({ inputSettings }: DetailsStepProps) {
  const { register, formState } = useFormContext()
  const hasCidrBlock =
    inputSettings?.some(({ name }) => name === 'cidr_block') || false

  return (
    <>
      <Text
        title="Details"
        subTitle="Provide details for your network. The name can be edit at a later."
      />

      <Illustration>
        <Img src={addNetworkImage} />
      </Illustration>

      <Label value="Network name" />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder="My network"
        error={formState.errors?.name}
        inputref={register({ required: true })}
      />

      <ConditionalComponent condition={hasCidrBlock}>
        <Label
          value="CIDR block"
          help
          helpValue="Required format x.x.x.x/y, where 'x' is a number between 0 and 255, and 'y' should be a number between 0 and 32"
        />
        <Input
          type="text"
          key="provision_input.settings.cidr_block"
          name="cidr_block"
          placeholder="10.108.0.0/20"
          error={formState.errors?.cidr_block}
          inputref={register({ required: true })}
        />
      </ConditionalComponent>
    </>
  )
}

export { DetailsStep }
