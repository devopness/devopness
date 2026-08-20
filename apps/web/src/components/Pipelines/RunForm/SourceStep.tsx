import React, { useMemo } from 'react'
import type { OptionProps } from '@components/Forms'
import { Select, SelectCustom } from '@components/Forms'
import type { SdkModels } from '@devopness/sdk-js'
import {
  Input,
  Label,
  FormText as Text,
  Illustration,
} from '@devopness/ui-react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import { EMPTY_CONTENT } from 'src/constants/content'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import type { Icon } from 'src/helpers/iconLoader'
import { useFormValues } from 'src/hooks/useFormValues'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

import { Img } from './styled'
import { formatPipelineToFormOption } from './utils'

const branchStepImage = getImageAssetURLFor('deploy_application.png')

type SourceStepFormData = {
  pipeline?: NestedValue<
    OptionProps<
      | Pick<
          SdkModels.PipelineRelation,
          'id' | 'name' | 'operation' | 'operation_human_readable'
        >
      | (typeof ADD_NEW_PIPELINE)['value']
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

type SourceStepProps = {
  formTitlePrefix: string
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
    iconNameLabel: 'branch' satisfies Icon,
    labelDescription: EMPTY_CONTENT,
    iconNameLabelDescription: 'commit' satisfies Icon,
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

const ADD_NEW_PIPELINE = buildAddNewResourceTypeOption({
  resourceType: 'pipeline',
})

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

function SourceStep({
  formTitlePrefix,
  showSourceFields,
  pipelines,
  loading,
  branches,
  tags,
}: SourceStepProps) {
  const { source_type, pipeline } = useFormValues<SourceStepFormData>()
  const { formState, control } = useFormContext<SourceStepFormData>()
  const pipelineOptions = useMemo(
    () => [
      ...(pipelines?.map(formatPipelineToFormOption) ?? []),
      ADD_NEW_PIPELINE,
    ],
    [pipelines]
  )
  const branchOptions = branches?.map(handleFormatBranchSelectData) ?? []
  const tagOptions =
    tags?.map((tag) => ({
      label: tag.name,
      iconNameLabel: 'tag' satisfies Icon,
      value: tag,
      labelDescription: '',
      iconNameLabelDescription: undefined,
    })) ?? []
  const isDeployPipeline =
    isDefined(pipeline) &&
    pipeline.value !== ADD_NEW_PIPELINE.value &&
    pipeline.value.operation === 'deploy'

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
    const defaultOptions: SelectCustomProps = {
      options: [],
    }

    if (!isDefined(name)) return defaultOptions

    const variableNames = Object.keys(
      variableOptions
    ) as unknown as TypeGuardReadonlyArray<keyof typeof variableOptions>
    if (!variableNames.includes(name)) return defaultOptions

    return variableOptions[name]
  }

  if (pipeline?.value === ADD_NEW_PIPELINE.value) {
    return (
      <Redirect
        to={joinPaths([
          location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:operation',
          '../',
          'pipelines',
          'add',
        ])}
      />
    )
  }

  return (
    <>
      <Text title={`${formTitlePrefix}: Select Source`} />
      <Illustration>
        <Img
          src={branchStepImage}
          alt="Branch Step"
          loading="eager"
        />
      </Illustration>
      <Label value="Pipeline" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select<
            UnpackNestedValue<
              NonNullable<SourceStepFormData['pipeline']>
            >['value']
          >
            inputref={ref}
            options={pipelineOptions}
            error={formState.errors?.pipeline}
            isLoading={loading?.pipelines}
            {...controllerProps}
          />
        )}
        name="pipeline"
        aria-label="pipeline"
        key="pipeline"
        placeholder="Select..."
        rules={{
          required: true,
        }}
        defaultValue={pipelineOptions
          .filter(({ value }) => value !== ADD_NEW_PIPELINE.value)
          .at(0)}
      />
      {showSourceFields && isDeployPipeline && (
        <>
          <Label value="Source" />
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
            rules={{
              required: true,
            }}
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
                    helpValue={hint}
                  />
                  <Controller
                    control={control}
                    render={({ ref, ...controllerProps }) =>
                      name === 'commit' ? (
                        <Input
                          type="text"
                          ref={ref}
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

export { handleFormatBranchSelectData, SourceStep }
export type { SourceStepFormData }
