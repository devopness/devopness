import { useCallback, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { ConfirmationStep } from 'src/components/Resources/Remove/ConfirmationStep'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import { isValidAction } from 'src/utils/type-guards'

interface PipelineStepRemoveFormProps {
  projectId: number
  environmentId: number
  pipelineDetailsUrl: string
  pipelineId: number
  pipelineStepId: number
}

function PipelineStepRemoveForm({
  projectId,
  environmentId,
  pipelineDetailsUrl,
  pipelineId,
  pipelineStepId,
}: PipelineStepRemoveFormProps) {
  const navigate = useNavigate()
  const useFormMethods = useForm({
    defaultValues: {
      confirmCheckbox: false,
      resourceName: '',
    },
    mode: 'onSubmit',
  })
  const { triggerNotification } = useNotifications()
  const [
    error,
    setError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const {
    data: pipelineStep,
    isLoading,
    remove,
    isSubmitting,
  } = usePipelineStep({
    pipelineId: pipelineId,
    stepId: pipelineStepId,
  })

  const onSubmit = useCallback(() => {
    const onSuccess = (response: any) => {
      triggerNotification({
        resourceType: 'step',
        operation: 'remove',
      })

      const actionId = response?.actionId
      if (isValidAction(actionId)) {
        navigate({
          to: `/actions/${String(actionId)}` as any,
        })
      } else {
        navigate({
          to: pipelineDetailsUrl,
          hash: 'steps',
        })
      }
    }

    const onError = (response: SdkExceptions.ErrorResponseData) => {
      setError(response)
    }

    if (!remove) return

    remove(
      {
        resourceId: pipelineStepId,
      },
      onSuccess,
      onError
    )
  }, [
    remove,
    pipelineStepId,
    pipelineDetailsUrl,
    navigate,
    triggerNotification,
  ])

  const onCancel = useCallback(() => {
    navigate({
      to: `${pipelineDetailsUrl}/steps/${pipelineStepId}`,
    })
  }, [
    navigate,
    pipelineDetailsUrl,
    pipelineStepId,
  ])

  const steppers: StepperDataProps<any>[] = [
    {
      label: 'Confirmation',
      component: (
        <ConfirmationStep
          cspName=""
          resource={{
            id: pipelineStepId,
            name: pipelineStep?.name ?? label.step,
            type: 'steps',
            humanReadableType: label.step,
            baseUrl: `/projects/${projectId}/environments/${environmentId}`,
          }}
          isDeleteOperation={false}
        />
      ),
      validateFields: [
        'confirmCheckbox',
        'resourceName',
      ],
    },
  ]

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isSubmitting}
          error={error}
        />
      </FormProvider>
    </Container>
  )
}

export { PipelineStepRemoveForm }
