import {
  Input,
  Label,
  FormText,
  Illustration,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form-v7'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { textDefinitions } from 'src/utils/textDefinitions'

import { addSubnetImage } from '.'
import { Img } from './styled'

type DetailsStepProps = {
  typeOptions: OptionProps[]
}

type DetailsStepFormData = {
  name: string
  type: OptionProps<SdkModels.SubnetType>
}

function DetailsStep({ typeOptions }: DetailsStepProps) {
  const { register, formState, control } = useFormContext<DetailsStepFormData>()

  return (
    <>
      <FormText
        title={`Define ${label.subnet} details`}
        subTitle={textDefinitions.cidrBlockDetails.subTitle}
      />

      <Illustration>
        <Img src={addSubnetImage} />
      </Illustration>

      <Label
        value="Name"
        helpValue={textDefinitions.editableName('subnet')}
      />
      <Input
        type="text"
        key="name"
        placeholder="My subnet"
        error={formState.errors?.name}
        {...register('name', {
          required: true,
        })}
      />

      <Label value="Type" />
      <Controller
        control={control}
        render={({ field, fieldState }) => (
          <Select
            options={typeOptions}
            error={fieldState.error}
            {...field}
          />
        )}
        key="type"
        name="type"
        rules={{
          required: true,
        }}
      />
    </>
  )
}

export { DetailsStep }
export type { DetailsStepFormData }
