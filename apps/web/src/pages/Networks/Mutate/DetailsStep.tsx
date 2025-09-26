import React from 'react'
import { useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { Input } from '@devopness/ui-react'

import { addNetworkImage } from '.'
import { Img } from './styled'
import { Text, Label, Illustration } from 'src/components/Forms'
import { InputCidrBlock } from 'src/components/Forms/Input/CidrBlock'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { useNetwork } from 'src/services/hooks/network/network'
import { textDefinitions } from 'src/utils/text-definitions'
import { isDefined } from 'src/utils/type-guards'

type DetailsStepFormData = {
  name: string
  cidr_block: string
}

type DetailsStepProps = {
  network: ReturnType<typeof useNetwork>['data']
  inputSettings: SdkModels.CloudProviderInputSettings[] | undefined
}

function DetailsStep({ inputSettings, network }: DetailsStepProps) {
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
      />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder="my-network"
        error={formState.errors?.name}
        ref={register({
          required: true,
        })}
        defaultValue={network?.name}
        readOnly={isDefined(network)}
      />

      <ConditionalComponent condition={hasCidrBlock}>
        <Label
          value="CIDR block"
          helpValue={textDefinitions.cidrBlockTooltip}
        />
        <InputCidrBlock
          type="text"
          key="provision_input.settings.cidr_block"
          name="cidr_block"
          placeholder={textDefinitions.cidrBlockPlaceholder}
          error={formState.errors?.cidr_block}
          defaultValue={
            isDefined(network) &&
            'cidr_block' in network.provision_input.settings
              ? network.provision_input.settings.cidr_block
              : undefined
          }
          readOnly={isDefined(network)}
        />
      </ConditionalComponent>
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
