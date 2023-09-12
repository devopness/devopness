import React from 'react'
import { useFormContext } from 'react-hook-form'

import { addNetworkImage } from '.'
import { Img } from './styled'
import { Input, Text, Label, Illustration } from 'src/components/Forms'

function CidrBlockStep() {
  const { register, formState } = useFormContext()

  return (
    <>
      <Text
        title="CIDR block"
        subTitle="Provide details for your network. The name can be edit at a later."
      />

      <Illustration>
        <Img src={addNetworkImage} />
      </Illustration>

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
    </>
  )
}

export { CidrBlockStep }
