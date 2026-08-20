import React from 'react'
import { Input, FormText as Text } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import type { Validate } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import type { OptionProps } from 'src/components/Forms'
import { Label, Select } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getResourceTypePluralFromUrl } from 'src/helpers/resourceType'
import type { usePipeline } from 'src/services/hooks/pipeline'

/**
 * Minimum number of actions that can run in parallel for this pipeline.
 * 0 means no limit of simultaneous actions.
 *
 * @see {@link https://api-docs.devopness.com/#tag/Pipelines/operation/addPipeline | addPipeline}
 * @see {@link https://api-docs.devopness.com/#tag/Pipelines/operation/updatePipeline | updatePipeline}
 */
const MAX_PARALLEL_ACTIONS_MIN = 0
/**
 * Maximum number of actions that can run in parallel for this pipeline.
 *
 * @see {@link https://api-docs.devopness.com/#tag/Pipelines/operation/addPipeline | addPipeline}
 * @see {@link https://api-docs.devopness.com/#tag/Pipelines/operation/updatePipeline | updatePipeline}
 */
const MAX_PARALLEL_ACTIONS_MAX = 10

const validateMaxParallelActions: Validate = (value) => {
  const parsedValue = Number(value ?? 0)

  if (parsedValue < MAX_PARALLEL_ACTIONS_MIN) {
    return `Value must be greater than or equal to ${MAX_PARALLEL_ACTIONS_MIN}`
  }
  if (parsedValue > MAX_PARALLEL_ACTIONS_MAX) {
    return `Value must be less than or equal to ${MAX_PARALLEL_ACTIONS_MAX}`
  }

  const notInteger = !Number.isInteger(parsedValue)

  if (notInteger) {
    return 'Value must be an integer'
  }

  return true
}

type DetailsStepFormData = {
  name: string
  operation: OptionProps<string>
  max_parallel_actions: string
}

type DetailsStepProps = {
  pipeline: ReturnType<typeof usePipeline>['data']
  isEditRoute: boolean
}

function DetailsStep({ pipeline, isEditRoute }: DetailsStepProps) {
  const { formState, control, register } = useFormContext<DetailsStepFormData>()

  const resourceTypePlural = getResourceTypePluralFromUrl(location.pathname)
  const { data, isLoading } = useStaticResourceType(resourceTypePlural)
  const operationOptions =
    data?.supported_operations
      .filter(
        ({ pipeline_settings }) =>
          (pipeline_settings?.max_pipelines_per_resource ?? 0) > 0
      )
      .map(({ operation_human_readable, operation }) => ({
        label: operation_human_readable ?? '',
        value: operation ?? '',
      })) ?? []

  return (
    <>
      <Text
        title={`Keep your resources always up-to-date using ${label.pipelines}`}
        subTitle={`
          Use pipelines to automate the deployment of resources in your environment, utilizing both predefined and customizable steps.
        `}
      />

      <Label
        value="Operation"
        helpValue={`
          The resource operation associated to the ${label.pipeline}.
        `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={operationOptions}
            error={formState.errors?.operation}
            isLoading={isLoading}
            readOnly={isEditRoute}
            {...controllerProps}
          />
        )}
        key="operation"
        name="operation"
        placeholder="Select..."
        rules={{
          required: true,
        }}
        defaultValue={operationOptions.find(
          (option) => option.value === pipeline?.operation
        )}
      />

      <Label
        value="Name"
        helpValue={`
          The ${label.pipeline} name. Useful to identify and
          differentiate between ${label.pipelines} in your
          ${label.environment}.
        `}
      />
      <Input
        type="text"
        name="name"
        error={formState.errors?.name}
        ref={register({
          required: true,
        })}
        defaultValue={pipeline?.name}
      />

      <Label
        value="Max parallel actions"
        helpValue={`
          Maximum number of ${label.actions} that can run in parallel for this ${label.pipeline}.
          '0' means no limit of simultaneous ${label.actions}.
          '1' means just a single ${label.action} will be started at a time to run this ${label.pipeline}.
          Must be between 0 and ${MAX_PARALLEL_ACTIONS_MAX}.
        `}
      />
      <Input
        type="number"
        name="max_parallel_actions"
        min={MAX_PARALLEL_ACTIONS_MIN}
        max={MAX_PARALLEL_ACTIONS_MAX}
        placeholder="0 (Unlimited), 1 (an action at a time) ... "
        error={formState.errors?.max_parallel_actions}
        defaultValue={pipeline?.max_parallel_actions}
        ref={register({
          validate: validateMaxParallelActions,
        })}
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
