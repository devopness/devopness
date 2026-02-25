import { useCallback, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { ConfirmationStep } from 'src/components/Resources/Remove/ConfirmationStep'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import usePipeline from 'src/services/hooks/pipeline'
import { isValidAction } from 'src/utils/type-guards'

interface PipelineRemoveFormProps {
  projectId: number
  environmentId: number
  resourceDetailsUrl: string
  pipelineId: number
}

function PipelineRemoveForm({
  projectId,
  environmentId,
  resourceDetailsUrl,
  pipelineId,
}: PipelineRemoveFormProps) {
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
    data: pipeline,
    isLoading,
    remove,
    isSubmitting,
  } = usePipeline(pipelineId)

  const onSubmit = useCallback(() => {
    const onSuccess = (response: any) => {
      triggerNotification({
        resourceType: 'pipeline',
        operation: 'remove',
      })

      const actionId = response?.actionId
      if (isValidAction(actionId)) {
        navigate({
          to: `/actions/${String(actionId)}` as any,
        })
      } else {
        navigate({
          to: resourceDetailsUrl,
          hash: 'pipelines',
        })
      }
    }

    const onError = (response: SdkExceptions.ErrorResponseData) => {
      setError(response)
    }

    if (!remove) return

    remove(
      {
        resourceId: pipelineId,
      },
      onSuccess,
      onError
    )
  }, [
    remove,
    pipelineId,
    resourceDetailsUrl,
    navigate,
    triggerNotification,
  ])

  const onCancel = useCallback(() => {
    navigate({
      to: `${resourceDetailsUrl}/pipelines/${pipelineId}`,
    })
  }, [
    navigate,
    resourceDetailsUrl,
    pipelineId,
  ])

  const steppers: StepperDataProps<any>[] = [
    {
      label: 'Confirmation',
      component: (
        <ConfirmationStep
          cspName=""
          resource={{
            id: pipelineId,
            name: pipeline?.name ?? label.pipeline,
            type: 'pipelines',
            humanReadableType: label.pipeline,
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

export { PipelineRemoveForm }
