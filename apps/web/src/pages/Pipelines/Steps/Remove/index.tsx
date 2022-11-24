import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import {
  Container,
  Loading as LoadingForm,
  Steppers,
} from 'src/components/Forms'
import { StepperDataProps } from 'src/components/Forms/Steppers'
import { getColor } from 'src/helpers/theme'
import { navigateTo } from 'src/hooks/breadcrumb'
import { useNotifications } from 'src/hooks/notification'
import { useEnvironment } from 'src/services/hooks/environment/environment'
import usePipeline from 'src/services/hooks/pipeline'

interface PipelineStepRemoveProps {
  pipelineId: string
  stepId: string
  environmentId: string
}

interface PipelineStepProps {
  name: string
  confirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const PipelineStepRemove = ({
  stepId,
  pipelineId,
  environmentId,
}: PipelineStepRemoveProps) => {
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const {
    isLoading: isLoadingPipeline,
    pipeline,
    modify,
    isUpdating,
  } = usePipeline(Number(pipelineId))
  const { isLoading: isLoadingEnvironment, environment } = useEnvironment(
    Number(environmentId)
  )

  const { notifySuccess } = useNotifications()

  const useFormMethods = useForm<PipelineStepProps>({
    defaultValues: {
      name: undefined,
      confirmName: undefined,
    },
    mode: 'onBlur',
  })

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const watchName = useFormMethods.watch('name')
  const watchConfirmName = useFormMethods.watch('confirmName')

  const steppers: StepperDataProps<PipelineStepProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['name', 'confirmName'],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const isLastStep = currentStep === steppers.length - 1

  const backToPipelineStepList = navigateTo('../../steps/')

  const handleSubmit = async () => {
    await modify.deleteStep(
      Number(pipelineId),
      Number(stepId),
      () => {
        notifySuccess(`${watchName} removed.`)
        backToPipelineStepList()
      },
      () => backToPipelineStepList()
    )
  }

  useEffect(() => {
    if (pipeline?.data?.steps) {
      const pipelineStep: SdkModels.Step = pipeline.data.steps.find(
        (step: SdkModels.Step) => step.id === Number(stepId)
      )

      if (pipelineStep?.name) {
        useFormMethods.setValue('name', pipelineStep.name)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pipeline])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    if (
      !isLoadingEnvironment &&
      !environment?.current_user_permissions?.includes('application:update')
    ) {
      backToPipelineStepList()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [environment?.current_user_permissions, isLoadingEnvironment])

  if (isLoadingPipeline || isLoadingEnvironment) {
    return (
      <Container>
        <LoadingForm ariaLabel="loading" />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<PipelineStepProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={handleSubmit}
          submitting={isUpdating}
          onCancel={backToPipelineStepList}
          disabledNext={!allowNext}
          updateCurrentStep={updateStep}
          forwardButton={isLastStep ? forwardButton : undefined}
        />
      </FormProvider>
    </Container>
  )
}

export default PipelineStepRemove
