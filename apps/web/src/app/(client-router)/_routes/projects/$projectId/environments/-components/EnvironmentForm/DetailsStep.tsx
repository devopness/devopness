import { useMemo } from 'react'
import { Input, Label } from '@devopness/ui-react'
import { useStaticEnvironment } from '@hooks/static'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import { Illustration, Text, TextArea } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/Select'
import Select from 'src/components/Forms/Select'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type useEnvironment from 'src/services/hooks/environment'
import { isDefined } from 'src/utils/type-guards'

import { Img } from './styled'

const environmentImage = getImageAssetURLFor('add-environment-image.png')

type DetailsStepFormData = {
  name: string
  type: NestedValue<OptionProps<string>>
  description?: string
}

type DetailsStepProps = {
  environment: ReturnType<typeof useEnvironment>['data']
}

function DetailsStep({ environment }: DetailsStepProps) {
  const { register, formState, control } = useFormContext<DetailsStepFormData>()
  const { data: environmentStaticData, isLoading: isLoadingStaticData } =
    useStaticEnvironment()

  const typeOptions = useMemo(
    () =>
      environmentStaticData?.types.map((environmentType) => ({
        ...environmentType,
        label: environmentType.human_readable,
      })) ?? [],
    [
      environmentStaticData,
    ]
  )

  return (
    <>
      <Text
        title="Create an environment"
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
        name="name"
        placeholder="Production"
        error={formState.errors?.name}
        defaultValue={environment?.name}
        ref={register({
          required: true,
        })}
      />

      <Label
        value="Type"
        helpValue="An organizational tag to identify the environment's purpose and risk level. This is a visual label—it doesn't change technical configuration but helps prevent mistakes like deploying to the wrong environment."
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={typeOptions}
            error={formState.errors?.type}
            isLoading={isLoadingStaticData}
            {...controllerProps}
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
            : null
        }
      />

      <Label
        value="Description"
        isOptional
        helpValue="Optional notes about this environment. Examples: 'Customer-facing production with auto-scaling', 'Staging for QA testing', 'Development for sprint 23'."
      />
      <TextArea
        type="text"
        key="description"
        name="description"
        placeholder={`Add a description to this ${label.environment}`}
        error={formState.errors?.description}
        defaultValue={environment?.description ?? undefined}
        inputref={register()}
      />
    </>
  )
}

export { DetailsStep }
export type { DetailsStepFormData }
