import React, { useEffect, useMemo } from 'react'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import branchStepImage from 'assets/images/deploy_application.png'

import { Img } from './styled'
import { formatPipelineToFormOption } from './utils'
import type { OptionProps } from 'src/components/Forms'
import {
  Illustration,
  Label,
  Select,
  SelectCustom,
  Text,
} from 'src/components/Forms'
import { isDefined } from 'src/utils/type-guards'

type PrepareStepFormData = {
  pipeline: NestedValue<
    OptionProps<{
      name: string
      id: number
      operation: string
    }>
  >
  branch: NestedValue<OptionProps<SdkModels.RepositoryBranch>>
}

type PrepareStepProps = {
  pipelines: SdkModels.PipelineRelation[] | undefined
  variables: SdkModels.PipelineSettingsVariable[] | undefined
  loading: {
    pipelines: boolean
    variables: boolean
  }
  branches?: SdkModels.RepositoryBranch[]
  lastDeployedBranch?: SdkModels.RepositoryBranch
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

function PrepareStep({
  pipelines,
  variables,
  loading,
  branches,
  lastDeployedBranch,
}: PrepareStepProps) {
  const { formState, control, setValue, getValues } =
    useFormContext<PrepareStepFormData>()
  const pipelineOptions = pipelines?.map(formatPipelineToFormOption) ?? []
  const branchOptions = branches?.map(handleFormatBranchSelectData) ?? []

  const hasBranchSelect = useMemo(
    () =>
      variables?.filter(({ name }) => isDefined(name) && name === 'branch')
        .length === 1,
    [
      variables,
    ]
  )

  useEffect(() => {
    if (!hasBranchSelect) return
    if (!isDefined(lastDeployedBranch)) return

    const branch = getValues()['branch']
    if (Boolean(branch)) return

    setValue('branch', handleFormatBranchSelectData(lastDeployedBranch))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    hasBranchSelect,
    lastDeployedBranch,
  ])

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
                shouldAutoSelectSingleOption={lastDeployedBranch === undefined}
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

export type { PrepareStepFormData }
export { PrepareStep }
