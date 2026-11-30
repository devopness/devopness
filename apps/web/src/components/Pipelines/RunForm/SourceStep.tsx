import React, { useMemo } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import {
  Input,
  Label,
  FormText,
  Illustration,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form-v7'
import { EMPTY_CONTENT } from 'src/constants/content'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import type { Icon } from 'src/helpers/iconLoader'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

import { Img } from './styled'
import { formatPipelineToFormOption } from './utils'

const branchStepImage = getImageAssetURLFor('deploy_application.png')

type SourceStepFormData = {
  pipeline?: OptionProps<
    | Pick<
        SdkModels.PipelineRelation,
        'id' | 'name' | 'operation' | 'operation_human_readable'
      >
    | (typeof ADD_NEW_PIPELINE)['value']
  >
  source_type?: OptionProps<(typeof deployVariables)[number]['name']>
  source_ref?:
    | OptionProps<SdkModels.RepositoryBranch | SdkModels.RepositoryTag>
    | string
    | null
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
    icon: 'branch' satisfies Icon,
    labelDescription: EMPTY_CONTENT,
    labelDescriptionIconName: 'commit' satisfies Icon,
    value: branch,
    iconSize: 11,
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
  const { source_type, pipeline } = useFormValuesV7<SourceStepFormData>()
  const { control, setValue } = useFormContext<SourceStepFormData>()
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
      icon: 'tag' satisfies Icon,
      value: tag,
      labelDescription: '',
      labelDescriptionIconName: undefined,
    })) ?? []
  const isDeployPipeline =
    isDefined(pipeline) &&
    pipeline.value !== ADD_NEW_PIPELINE.value &&
    pipeline.value.operation === 'deploy'

  type SelectCustomProps = Omit<Parameters<typeof Select>[0], 'name'>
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
      <FormText title={`${formTitlePrefix}: Select Source`} />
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
        render={({ field, fieldState }) => (
          <Select<NonNullable<SourceStepFormData['pipeline']>['value']>
            options={pipelineOptions}
            placeholder="Select..."
            error={fieldState.error}
            isLoading={loading?.pipelines}
            {...field}
          />
        )}
        name="pipeline"
        key="pipeline"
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
            render={({ field, fieldState }) => (
              <Select
                options={deployVariables.map(({ human_readable, name }) => ({
                  label: human_readable,
                  value: name,
                }))}
                placeholder="Select..."
                aria-label="source_type"
                error={fieldState.error}
                isLoading={loading.variables}
                {...field}
                onChange={(selected) => {
                  field.onChange(selected)

                  if (!isDefined(selected) || !('value' in selected)) return

                  if (selected.value === 'commit') {
                    setValue('source_ref', '')
                  } else if (selected.value === 'branch') {
                    setValue('source_ref', branchOptions[0] ?? null)
                  } else if (selected.value === 'tag') {
                    setValue('source_ref', tagOptions[0] ?? null)
                  }
                }}
              />
            )}
            name="source_type"
            key="source_type"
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
                    render={({ field, fieldState }) =>
                      name === 'commit' ? (
                        <Input
                          type="text"
                          error={fieldState.error}
                          {...field}
                          value={
                            typeof field.value === 'string' ? field.value : ''
                          }
                        />
                      ) : (
                        <Select
                          {...getVariableOptions(name)}
                          error={fieldState.error}
                          isLoading={loading.variables}
                          {...field}
                          value={
                            typeof field.value === 'string' ? null : field.value
                          }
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
