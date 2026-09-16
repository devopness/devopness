import React, { useState } from 'react'
import {
  Container,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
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
  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | null | undefined
  >(null)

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

  /**
   * When the edit flow is opened from the pipeline steps tab, return users to
   * the tab anchor after canceling or saving so they stay on the steps list.
   */
  const shouldReturnToSteps = new URLSearchParams(window.location.search).has(
    'return-to-pipeline-steps'
  )
  const editRedirectUrl = shouldReturnToSteps
    ? `${pipelineDetailsUrl}#steps`
    : `${pipelineDetailsUrl}/steps/${pipelineStepId}`

  if (isLoading) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  const steppersData: StepperDataProps[] = [
    {
      label: 'Details',
      component: <DetailsStep pipelineStep={pipelineStep} />,
      validateFields: ['name', 'command'],
    },
  ]

  const onCancel = () => {
    if (isEditRoute) {
      navigate({ to: editRedirectUrl })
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
          navigate({ to: editRedirectUrl })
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
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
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
