import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Input } from '@devopness/ui-react'

import { addSubnetImage } from '.'
import { Img } from './styled'
import { Text, Label, Illustration } from 'src/components/Forms'
import { textDefinitions } from 'src/utils/text-definitions'

type CidrBlockStepFormData = {
  cidr_block: string
}

function CidrBlockStep() {
  const { register, formState } = useFormContext()

  return (
    <>
      <Text
        title="Define CIDR block"
        subTitle={textDefinitions.cidrBlockDetails.subTitle}
      />

      <Illustration>
        <Img src={addSubnetImage} />
      </Illustration>

      <Label
        value="CIDR block"
        helpValue={textDefinitions.cidrBlockTooltip}
      />
      <Input
        type="text"
        key="provision_input.settings.cidr_block"
        name="cidr_block"
        placeholder={textDefinitions.cidrBlockPlaceholder}
        error={formState.errors?.cidr_block}
        ref={register({
          required: false,
        })}
      />
    </>
  )
}

export type { CidrBlockStepFormData }
export { CidrBlockStep }
