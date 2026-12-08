import { Input, Label, FormText, Illustration } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form-v7'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { validateCidrBlock } from 'src/helpers/validateCidrBlock'
import { textDefinitions } from 'src/utils/textDefinitions'
import { isDefined } from 'src/utils/typeGuards'

import type { CredentialStepFormData } from './CredentialStep'
import { addSubnetImage } from '.'
import { Img } from './styled'

type CidrBlockStepFormData = {
  cidr_block: string
}

function CidrBlockStep() {
  const { formState, register, watch } = useFormContext<
    CidrBlockStepFormData & CredentialStepFormData
  >()
  const selectedNetwork = watch('network')
  const networkValue = selectedNetwork?.value
  const networkSettings =
    networkValue &&
    typeof networkValue === 'object' &&
    'provision_input' in networkValue
      ? networkValue.provision_input?.settings
      : undefined
  const networkCidrBlock =
    networkSettings &&
    'cidr_block' in networkSettings &&
    typeof networkSettings.cidr_block === 'string'
      ? networkSettings.cidr_block
      : undefined

  return (
    <>
      <FormText
        title="Define CIDR block"
        subTitle={textDefinitions.cidrBlockDetails.subTitle}
      />

      <Illustration>
        <Img src={addSubnetImage} />
      </Illustration>

      <Label value={label.network} />
      <Input
        type="text"
        value={selectedNetwork?.label || ''}
        onChange={() => {}} // Empty handler to avoid React warning
        readOnly
        disabled={!isDefined(selectedNetwork)}
      />

      <Label
        value="Network CIDR block"
        helpValue="The parent network's CIDR block. This subnet must be within this IP range"
      />
      <Input
        type="text"
        value={networkCidrBlock || ''}
        onChange={() => {}} // Empty handler to avoid React warning
        readOnly
        disabled={!isDefined(networkCidrBlock)}
      />

      <Label
        value="Subnet CIDR block"
        helpValue={textDefinitions.cidrBlockTooltip}
      />
      <Input
        type="text"
        key="provision_input.settings.cidr_block"
        placeholder={textDefinitions.cidrBlockPlaceholder}
        error={formState.errors?.cidr_block}
        required={true}
        {...register('cidr_block', {
          required: true,
          validate: (value) =>
            validateCidrBlock(value, {
              parentNetwork: networkCidrBlock,
              minCidrSuffix: 16,
              maxCidrSuffix: 28,
            }),
        })}
      />
    </>
  )
}

export { CidrBlockStep }
export type { CidrBlockStepFormData }
