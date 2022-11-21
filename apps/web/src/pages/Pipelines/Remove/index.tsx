import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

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
import { usePipeline } from 'src/services/hooks/pipeline/pipeline'

interface PipelineRemoveProps {
  pipelineId: string
  environmentId: string
}

interface PipelineProps {
  pipelineName: string
  pipelineConfirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const PipelineRemove = ({ environmentId, pipelineId }: PipelineRemoveProps) => {
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const {
    isLoading: isLoadingPipeline,
    pipeline,
    isRemoving,
    remove,
  } = usePipeline(Number(pipelineId))
  const { isLoading: isLoadingEnvironment, environment } = useEnvironment(
    Number(environmentId)
  )
  const useFormMethods = useForm<PipelineProps>({
    defaultValues: {
      pipelineName: undefined,
      pipelineConfirmName: undefined,
    },
    mode: 'onBlur',
  })

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const { notifySuccess } = useNotifications()
  const watchPipelineName = useFormMethods.watch('pipelineName')
  const watchPipelineConfirmName = useFormMethods.watch('pipelineConfirmName')
  const steppers: StepperDataProps<PipelineProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['pipelineName', 'pipelineConfirmName'],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const isLastStep = currentStep === steppers.length - 1

  const backToPipelineList = navigateTo('../../')
  const handleSubmit = async () => {
    await remove(
      Number(pipelineId),
      () => {
        notifySuccess(`${pipeline?.name} removed.`)
        backToPipelineList()
      },
      () => true
    )
  }

  useEffect(() => {
    if (pipeline?.name) {
      useFormMethods.setValue('pipelineName', pipeline.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pipeline])

  useEffect(() => {
    setAllowNext(watchPipelineConfirmName === watchPipelineName)
  }, [watchPipelineConfirmName, watchPipelineName])

  useEffect(() => {
    if (
      !isLoadingEnvironment &&
      !environment?.current_user_permissions?.includes(
        'application:change-pipeline-step-user'
      )
    ) {
      backToPipelineList()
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
        <Steppers<PipelineProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={handleSubmit}
          submitting={isRemoving}
          onCancel={backToPipelineList}
          disabledNext={!allowNext}
          updateCurrentStep={updateStep}
          forwardButton={isLastStep ? forwardButton : undefined}
        />
      </FormProvider>
    </Container>
  )
}

export default PipelineRemove
