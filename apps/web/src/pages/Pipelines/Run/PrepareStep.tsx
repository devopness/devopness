import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import branchStepImage from 'assets/images/deploy_application.png'

import { Img } from './styled'
import { formatPipelineToFormOption } from './utils'
import {
  Illustration,
  Label,
  Select,
  SelectCustom,
  Text,
} from 'src/components/Forms'

export type PrepareStepFormData = {
  pipeline: {
    label: string
    value: {
      name: string
      id: number
      operation: string
    }
  }
  branch: {
    label: string
    value: SdkModels.RepositoryBranch
  }
}

type PrepareStepProps = {
  pipelines: SdkModels.PipelineRelation[] | undefined
  variables: SdkModels.PipelineSettingsVariable[] | undefined
  loading: {
    pipelines: boolean
    variables: boolean
  }
  branches?: SdkModels.RepositoryBranch[]
}

const handleFormatBranchSelectData = (branch: SdkModels.RepositoryBranch) => {
  const option = {
    label: '',
    iconNameLabel: 'branch',
    labelDescription: '-',
    iconNameLabelDescription: 'commit',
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

export default function PrepareStep<FormData extends PrepareStepFormData>({
  pipelines,
  variables,
  loading,
  branches,
}: PrepareStepProps) {
  const { formState, control, clearErrors } = useFormContext<FormData>()
  const pipelineOptions = pipelines?.map(formatPipelineToFormOption) ?? []
  const branchOptions = branches?.map(handleFormatBranchSelectData) ?? []

  return (
    <>
      <Text
        title="Prepare the pipeline"
        subTitle="Choose the desired pipeline!"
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
      {variables?.map(({ hint, human_readable, name, required }) => (
        <>
          <Label
            value={human_readable}
            role="label"
            help={hint !== undefined}
            helpValue={hint}
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <SelectCustom
                inputref={ref}
                options={branchOptions}
                error={formState.errors?.branch}
                isLoading={loading?.variables}
                {...controllerProps}
              />
            )}
            key={name}
            name={name || ''}
            rules={{ required: required }}
            defaultValue={null}
          />
        </>
      ))}
    </>
  )
}
