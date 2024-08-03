import React from 'react'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import branchStepImage from 'assets/images/deploy_application.png'

import { Img } from './styled'
import { formatPipelineToFormOption } from './utils'
import type { OptionProps } from 'src/components/Forms'
import {
  Input,
  Illustration,
  Label,
  Select,
  SelectCustom,
  Text,
} from 'src/components/Forms'
import { EMPTY_CONTENT } from 'src/constants/content'
import type { IconType } from 'src/helpers/iconLoader'
import { useFormValues } from 'src/hooks/useFormValues'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

type PrepareStepFormData = {
  pipeline: NestedValue<
    OptionProps<
      Pick<
        SdkModels.PipelineRelation,
        'id' | 'name' | 'operation' | 'operation_human_readable'
      >
    >
  >
  source_type?: NestedValue<
    OptionProps<(typeof deployVariables)[number]['name']>
  >
  source_ref?:
    | NestedValue<
        OptionProps<SdkModels.RepositoryBranch | SdkModels.RepositoryTag>
      >
    | string
}

type PrepareStepProps = {
  isPipelineReadOnly?: boolean
  showSourceFields: boolean
  pipelines: SdkModels.PipelineRelation[] | undefined
  loading: {
    pipelines: boolean
    variables: boolean
  }
  branches?: SdkModels.RepositoryBranch[]
  tags?: SdkModels.RepositoryTag[]
}

function handleFormatBranchSelectData(branch: SdkModels.RepositoryBranch) {
  const option = {
    label: '',
    iconNameLabel: 'branch' satisfies IconType,
    labelDescription: EMPTY_CONTENT,
    iconNameLabelDescription: 'commit' satisfies IconType,
    value: branch,
  }

  if (branch.name) {
    option.label = branch.name
  }

  if (branch.commit && branch.commit.hash && branch.commit.message) {
    option.labelDescription = `(${branch.commit.hash.slice(0, 8)}) ${
      branch.commit.message
    }`
  }

  return option
}

type VariableValidation = {
  required?: boolean
  min?: number
  max?: number
  regex?: {
    value: string
    message: string
  }
}

type PipelineSettingsVariable = Omit<
  SdkModels.PipelineSettingsVariable,
  'type' | 'required'
> & {
  name: `${SdkModels.SourceType}`
  validation: VariableValidation
}

const deployVariables = [
  {
    name: 'branch',
    human_readable: 'Branch',
    hint: 'The name of the branch from which the application source code will be retrieved and deployed. If not provided, the application default branch will be used.',
    validation: {
      required: false,
    },
  },
  {
    name: 'commit',
    human_readable: 'Commit',
    hint: 'The commit hash from which the application source code will be retrieved and deployed.',
    validation: {
      required: false,
      min: 7,
      max: 40,
      regex: {
        value: '[a-zA-Z0-9]+',
        message: 'Must contain only letters and numbers',
      },
    },
  },
  {
    name: 'tag',
    human_readable: 'Tag',
    hint: 'The name of the tag from which the application source code will be retrieved and deployed.',
    validation: {
      required: false,
    },
  },
] as const satisfies PipelineSettingsVariable[]

function PrepareStep({
  isPipelineReadOnly,
  showSourceFields,
  pipelines,
  loading,
  branches,
  tags,
}: PrepareStepProps) {
  const { source_type, pipeline } = useFormValues<PrepareStepFormData>()
  const { formState, control } = useFormContext<PrepareStepFormData>()
  const pipelineOptions = pipelines?.map(formatPipelineToFormOption) ?? []
  const branchOptions = branches?.map(handleFormatBranchSelectData) ?? []
  const tagOptions =
    tags?.map((tag) => ({
      label: tag.name,
      iconNameLabel: 'tag' satisfies IconType,
      value: tag,
      labelDescription: '',
      iconNameLabelDescription: '' satisfies IconType,
    })) ?? []
  const isDeployPipeline =
    isDefined(pipeline) && pipeline.value.operation === 'deploy'

  type SelectCustomProps = Omit<Parameters<typeof SelectCustom>[0], 'name'>
  const variableOptions = {
    branch: {
      options: branchOptions,
    },
    tag: {
      options: tagOptions,
    },
  } as const satisfies Record<
    Exclude<(typeof deployVariables)[number]['name'], 'commit'>,
    SelectCustomProps
  >

  const getVariableOptions = (name: string | undefined) => {
    const defaultOptions: SelectCustomProps = { options: [] }

    if (!isDefined(name)) return defaultOptions

    const variableNames = Object.keys(
      variableOptions
    ) as unknown as TypeGuardReadonlyArray<keyof typeof variableOptions>
    if (!variableNames.includes(name)) return defaultOptions

    return variableOptions[name]
  }

  return (
    <>
      <Text
        title="Prepare the pipeline for execution"
        subTitle="Choose a pipeline to run."
      />
      <Illustration>
        <Img src={branchStepImage} />
      </Illustration>
      <Label
        value="Pipeline"
        role="label"
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={pipelineOptions}
            error={formState.errors?.pipeline}
            isLoading={loading?.pipelines}
            readOnly={isPipelineReadOnly}
            placeholder={isPipelineReadOnly ? 'Loading...' : undefined}
            {...controllerProps}
          />
        )}
        name="pipeline"
        aria-label="pipeline"
        key="pipeline"
        placeholder="Select..."
        rules={{ required: true }}
        defaultValue={null}
      />
      {showSourceFields && isDeployPipeline && (
        <>
          <Label
            value="Source"
            role="label"
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={deployVariables.map(({ human_readable, name }) => ({
                  label: human_readable,
                  value: name,
                }))}
                error={formState.errors?.source_type}
                defaultValue={{
                  label: deployVariables[0].human_readable,
                  value: deployVariables[0].name,
                }}
                isLoading={loading.variables}
                {...controllerProps}
              />
            )}
            name="source_type"
            aria-label="source_type"
            key="source_type"
            placeholder="Select..."
            rules={{ required: true }}
            defaultValue={{
              label: deployVariables[0].human_readable,
              value: deployVariables[0].name,
            }}
          />
          {isDefined(source_type) &&
            deployVariables
              .filter(({ name }) => name === source_type.value)
              .map(({ hint, human_readable, name, validation }) => (
                <React.Fragment key={name}>
                  <Label
                    value={human_readable}
                    role="label"
                    help={hint !== undefined}
                    helpValue={hint}
                  />
                  <Controller
                    control={control}
                    render={({ ref, ...controllerProps }) =>
                      name === 'commit' ? (
                        <Input
                          type="text"
                          inputref={ref}
                          error={formState.errors.source_ref}
                          {...controllerProps}
                          value={controllerProps.value ?? ''}
                        />
                      ) : (
                        <SelectCustom
                          {...getVariableOptions(name)}
                          error={formState.errors.source_ref}
                          inputref={ref}
                          isLoading={loading.variables}
                          {...controllerProps}
                        />
                      )
                    }
                    name="source_ref"
                    rules={{
                      required: validation.required,
                      minLength:
                        'min' in validation
                          ? {
                              value: validation.min,
                              message: `Must be at least ${validation.min} characters`,
                            }
                          : undefined,
                      maxLength:
                        'max' in validation
                          ? {
                              value: validation.max,
                              message: `Must not be greater than ${validation.max} characters`,
                            }
                          : undefined,
                      pattern:
                        'regex' in validation
                          ? {
                              value: new RegExp(validation.regex.value),
                              message: validation.regex.message,
                            }
                          : undefined,
                    }}
                    defaultValue={null}
                  />
                </React.Fragment>
              ))}
        </>
      )}
    </>
  )
}

export type { PrepareStepFormData }
export { handleFormatBranchSelectData, PrepareStep }
