import {
  Input,
  Label,
  FormText as Text,
  Illustration,
} from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import type { OptionProps } from 'src/components/Forms'
import { Select } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { textDefinitions } from 'src/utils/text-definitions'

import { addSubnetImage } from '.'
import { Img } from './styled'

type DetailsStepProps = {
  typeOptions: OptionProps[]
}

function DetailsStep({ typeOptions }: DetailsStepProps) {
  const { register, formState, control } = useFormContext()

  return (
    <>
      <Text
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
        name="name"
        placeholder="My subnet"
        error={formState.errors?.name}
        ref={register({
          required: true,
        })}
      />

      <Label value="Type" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={typeOptions}
            error={formState.errors?.type}
            {...controllerProps}
          />
        )}
        key="type"
        name="type"
        rules={{
          required: true,
        }}
        defaultValue={null}
      />
    </>
  )
}

export { DetailsStep }
