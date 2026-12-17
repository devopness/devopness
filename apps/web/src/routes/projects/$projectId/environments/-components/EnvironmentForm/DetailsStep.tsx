import { useMemo } from 'react'
import {
  Input,
  Label,
  FormText,
  TextArea,
  Illustration,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { useStaticEnvironment } from '@hooks/static'
import { Controller, useFormContext } from 'react-hook-form'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type useEnvironment from 'src/services/hooks/environment'
import { isDefined } from 'src/utils/typeGuards'

import { Img } from './styled'

const environmentImage = getImageAssetURLFor('add-environment-image.png')

type DetailsStepFormData = {
  name: string
  type: OptionProps<string>
  description?: string
}

type DetailsStepProps = {
  environment: ReturnType<typeof useEnvironment>['data']
  isEditRoute?: boolean
}

function DetailsStep({ environment, isEditRoute = false }: DetailsStepProps) {
  const { register, formState, control } = useFormContext<DetailsStepFormData>()
  const { data: environmentStaticData, isLoading: isLoadingStaticData } =
    useStaticEnvironment()

  const typeOptions = useMemo(
    () =>
      environmentStaticData?.types.map((environmentType) => ({
        ...environmentType,
        label: environmentType.human_readable,
      })) ?? [],
    [environmentStaticData]
  )

  return (
    <>
      <FormText
        title={isEditRoute ? 'Edit an environment' : 'Create an environment'}
        subTitle={`In Devopness, environments are where your resources actually live. Within a project, you can create multiple environments like Production, Staging, and Development. Each environment contains its own applications, servers, databases, credentials, and other infrastructure resources.`}
      />

      <Illustration>
        <Img src={environmentImage} />
      </Illustration>

      <Label
        value="Name"
        helpValue="A name that identifies this environment. Examples: 'Production', 'Staging', 'Development', 'QA', 'Demo'."
      />
      <Input
        type="text"
        placeholder="Production"
        error={formState.errors?.name}
        defaultValue={environment?.name}
        {...register('name', {
          required: true,
        })}
      />

      <Label
        value="Type"
        helpValue="An organizational tag to identify the environment's purpose and risk level. This is a visual label—it doesn't change technical configuration but helps prevent mistakes like deploying to the wrong environment."
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Select
            options={typeOptions}
            error={formState.errors?.type}
            isLoading={isLoadingStaticData}
            {...field}
          />
        )}
        key="type"
        name="type"
        rules={{
          required: true,
        }}
        defaultValue={
          isDefined(environment)
            ? {
                label: environment.type_human_readable,
                value: environment.type,
              }
            : undefined
        }
      />

      <Label
        value="Description"
        isOptional
        helpValue="Optional notes about this environment. Examples: 'Customer-facing production with auto-scaling', 'Staging for QA testing', 'Development for sprint 23'."
      />
      <TextArea
        key="description"
        {...register('description')}
        placeholder={`Add a description to this ${label.environment}`}
        error={formState.errors?.description}
        defaultValue={environment?.description ?? undefined}
      />
    </>
  )
}

export { DetailsStep }
export type { DetailsStepFormData }
