import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import type { WindowLocation, NavigateFn } from '@reach/router'
import { useLocation } from '@reach/router'
import path from 'path'

import PrepareStep from './PrepareStep'
import type { PrepareStepFormData } from './PrepareStep'
import type { RunStepFormData } from './RunStep'
import RunStep from './RunStep'
import type { PipelineOptionData } from './utils'
import { formatPipelineToFormOption } from './utils'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { PipelineResourceTypes } from 'src/constants/resourceTypes'
import usePipeline from 'src/services/hooks/pipeline'

export * from './utils'

type RunPipelinePageProps = {
  projectId: string
  environmentId: string
  resourceId: string
  resourceType: keyof PipelineResourceTypes
  subResourceId?: string
  subResourceType?: 'ssl-certificates'
  navigate: NavigateFn
}

type RunPipelineFormData = PrepareStepFormData & RunStepFormData

type FormStepsData<T extends {}> = StepperDataProps<T>[]

export default function RunPipeline({
  navigate,
  projectId,
  environmentId,
  resourceId,
  resourceType,
  subResourceId,
  subResourceType,
}: RunPipelinePageProps) {
  const pipelineResourceId = subResourceId ?? resourceId
  const pipelineResourceType = subResourceType ?? resourceType
  const resourceDetailsPath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    pipelineResourceType,
    pipelineResourceId
  )
  const [
    errorData,
    setErrorData,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { addPipelineAction, isAddingPipelineAction } = usePipeline(null)
  const location = useLocation() as WindowLocation<{
    pipeline?: string
  }>
  const pipelineDefaultData: PipelineOptionData =
    location.state?.pipeline && JSON.parse(location.state?.pipeline)
  const formDefaultValues = pipelineDefaultData?.id
    ? {
        pipeline: formatPipelineToFormOption(pipelineDefaultData),
      }
    : undefined
  const useFormMethods = useForm<RunPipelineFormData>({
    mode: 'onBlur',
    defaultValues: formDefaultValues,
  })

  const onFormSubmit: SubmitHandler<RunPipelineFormData> = ({ pipeline }) => {
    addPipelineAction(pipeline.value.id, {}, undefined, (error) => {
      setErrorData(error)
    })
  }

  const onFormCancel = () => {
    navigate(resourceDetailsPath)
  }

  const formSteps: FormStepsData<RunPipelineFormData> = [
    {
      label: 'Prepare',
      component: (
        <PrepareStep
          resourceType={pipelineResourceType}
          resourceId={pipelineResourceId}
        />
      ),
      validateFields: [
        'pipeline',
      ],
    },
    {
      label: 'Run',
      component: (
        <RunStep environmentId={environmentId} basePath={resourceDetailsPath} />
      ),
      validateFields: [],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<RunPipelineFormData>
          useFormMethods={useFormMethods}
          steppersData={formSteps}
          onSubmit={onFormSubmit}
          onCancel={onFormCancel}
          submitting={isAddingPipelineAction}
          error={errorData}
          confirmButton={{
            backgroundColor: '',
            value: 'Run Pipeline',
            borderColor: '',
          }}
        />
      </FormProvider>
    </Container>
  )
}
