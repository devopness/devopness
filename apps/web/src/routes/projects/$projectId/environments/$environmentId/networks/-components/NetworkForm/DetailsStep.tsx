import type { SdkModels } from '@devopness/sdk-js'
import {
  Input,
  Label,
  FormText as Text,
  Illustration,
} from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { validateCidrBlock } from 'src/helpers/validateCidrBlock'
import type { useNetwork } from 'src/services/hooks/network/network'
import { textDefinitions } from 'src/utils/text-definitions'
import { isDefined } from 'src/utils/type-guards'

import { addNetworkImage } from './index'
import { Img } from './styled'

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
        <Input
          type="text"
          key="provision_input.settings.cidr_block"
          name="cidr_block"
          placeholder={textDefinitions.cidrBlockPlaceholder}
          error={formState.errors?.cidr_block}
          ref={register({
            required: true,
            validate: (value) => validateCidrBlock(value),
          })}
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

export { DetailsStep }
export type { DetailsStepFormData }
