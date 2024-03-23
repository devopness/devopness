import React from 'react'
import { useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { addNetworkImage } from '.'
import { Img } from './styled'
import {
  Input as InputRoot,
  Text,
  Label,
  Illustration,
} from 'src/components/Forms'
import { InputCidrBlock } from 'src/components/Forms/Input/CidrBlock'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { textDefinitions } from 'src/utils/text-definitions'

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
        title="Provide network details"
        subTitle={textDefinitions.cidrBlockDetails.subTitle}
      />

      <Illustration>
        <Img src={addNetworkImage} />
      </Illustration>

      <Label
        value={textDefinitions.input.name.label}
        helpValue={textDefinitions.editableName('network')}
        help
      />
      <InputRoot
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
          helpValue={textDefinitions.cidrBlockTooltip}
        />
        <InputCidrBlock
          type="text"
          key="provision_input.settings.cidr_block"
          name="cidr_block"
          placeholder={textDefinitions.cidrBlockPlaceholder}
          error={formState.errors?.cidr_block}
        />
      </ConditionalComponent>
    </>
  )
}

export { DetailsStep }
