import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import branchStepImage from 'assets/images/deploy_application.png'

import { Img } from './styled'
import { formatPipelineToFormOption } from './utils'
import { Illustration, Label, Select, Text } from 'src/components/Forms'
import { PipelineResourceTypes } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'
import int from 'src/utils/int'

export type PrepareStepFormData = {
  pipeline: {
    label: string
    value: {
      name: string
      id: number
      operation: string
    }
  }
}

type PrepareStepProps = {
  resourceType: keyof PipelineResourceTypes
  resourceId: string | undefined
}

export default function PrepareStep<FormData extends PrepareStepFormData>({
  resourceType,
  resourceId,
}: PrepareStepProps) {
  const { formState, control } = useFormContext<FormData>()
  const { currentPage } = usePagination()
  const { data: resourcePipelines, isLoading: isResourcePipelinesLoading } =
    usePipelinesByResource(resourceType, int(resourceId), currentPage)
  const pipelineOptions =
    resourcePipelines?.map(formatPipelineToFormOption) ?? []

  return (
    <>
      <Text
        title="Prepare the pipeline"
        subTitle="Choose the desired pipeline!"
      />
      <Illustration>
        <Img src={branchStepImage} />
      </Illustration>
      <Label value="Pipeline" role="label" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={pipelineOptions}
            isLoading={isResourcePipelinesLoading}
            error={formState.errors?.pipeline}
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
    </>
  )
}
