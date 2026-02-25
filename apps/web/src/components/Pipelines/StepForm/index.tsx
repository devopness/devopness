import React, { useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import int from 'src/utils/int'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'

type MutatePipelineStepFormData = DetailsStepFormData

interface PipelineStepFormProps {
  pipelineDetailsUrl: string
  pipelineId: number
  pipelineStepId?: number
  mode: 'add' | 'edit'
}

function PipelineStepForm({
  pipelineDetailsUrl,
  pipelineId,
  pipelineStepId,
  mode,
}: PipelineStepFormProps) {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const useFormMethods = useForm<MutatePipelineStepFormData>({
    mode: 'onBlur',
  })
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  const isEditRoute = mode === 'edit'

  const {
    data: pipelineStep,
    isLoading,
    isSubmitting,
    create,
    update,
  } = usePipelineStep({
    pipelineId,
    stepId: isEditRoute ? pipelineStepId : undefined,
  })

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const steppersData: StepperDataProps<MutatePipelineStepFormData>[] = [
    {
      label: 'Details',
      component: <DetailsStep pipelineStep={pipelineStep} />,
      validateFields: [
        'name',
        'command',
      ],
    },
  ]

  const onCancel = () => {
    if (isEditRoute) {
      navigate({
        to: `${pipelineDetailsUrl}/steps/${pipelineStepId}`,
      })
    } else {
      navigate({ to: `${pipelineDetailsUrl}#steps` })
    }
  }

  const onSubmit: SubmitHandler<MutatePipelineStepFormData> = async (data) => {
    const mutate = isEditRoute ? update : create

    mutate(
      {
        ...data,
        id: pipelineStep?.id ?? pipelineStepId,
        pipelineId: pipelineStep?.pipeline_id ?? pipelineId,
        runner: pipelineStep?.runner ?? SdkModels.PipelineStepRunnerName.Custom,
        run_as_user: pipelineStep?.run_as_user ?? 'devopness',
      },
      ({ data: response }) => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: isEditRoute ? 'update' : 'create',
          name: 'step',
          provider_name: 'Devopness',
          id: pipelineStepId ?? data.name,
        })
        triggerNotification({
          resourceType: 'step',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (isEditRoute) {
          navigate({
            to: `${pipelineDetailsUrl}/steps/${pipelineStepId}`,
          })
          return
        }

        navigate({ to: `${pipelineDetailsUrl}#steps` })
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppersData}
          onSubmit={onSubmit}
          onCancel={onCancel}
          error={formError}
          submitting={isSubmitting}
        />
      </FormProvider>
    </Container>
  )
}

export { PipelineStepForm }
