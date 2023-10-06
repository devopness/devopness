import React from 'react'
import { useFormContext } from 'react-hook-form'

import { addNetworkImage } from '.'
import { Img } from './styled'
import { Text, Label, Illustration } from 'src/components/Forms'
import { Input } from 'src/components/Forms/Input'
import { textDefinitions } from 'src/utils/text-definitions'

type CidrBlockStepProps = {
  networkCidrBlock: string | undefined
}
function CidrBlockStep({ networkCidrBlock }: CidrBlockStepProps) {
  const { formState } = useFormContext()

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
        helpValue={textDefinitions.cidrBlockTooltip}
      />
      <Input.CidrBlock
        type="text"
        key="provision_input.settings.cidr_block"
        name="cidr_block"
        placeholder={textDefinitions.cidrBlockPlaceholder}
        error={formState.errors?.cidr_block}
        parentNetwork={networkCidrBlock}
      />
    </>
  )
}

export { CidrBlockStep }
