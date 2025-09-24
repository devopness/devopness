import React, { useMemo } from 'react'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import { Label } from '@devopness/ui-react'
import { useStaticEnvironment } from '@hooks/static'

import { Img } from './styled'
import { Text, Illustration, Input, TextArea } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/Select'
import Select from 'src/components/Forms/Select'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type useEnvironment from 'src/services/hooks/environment'
import { isDefined } from 'src/utils/type-guards'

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
        title={`
          Ease your ${label.project} management by gathering its
          resources by ${label.environments}
        `}
        subTitle={`
          With Devopness, you can organize ${label.project} resources
          by as many ${label.environments} as you wish, possibiliting a
          reduction of mean time to repair and better organizational
          control and migration.
        `}
      />

      <Illustration>
        <Img src={environmentImage} />
      </Illustration>

      <Label value="Name" />
      <Input
        type="text"
        name="name"
        placeholder="Production"
        error={formState.errors?.name}
        defaultValue={environment?.name}
        inputref={register({
          required: true,
        })}
      />

      <Label
        value="Type"
        helpValue={`
          The ${label.environment} type doesn't apply any changes
          in your configuration, it's just a tag that will help
          in organizing
        `}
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

export type { DetailsStepFormData }
export { DetailsStep }
