import { useCallback, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { ConfirmationStep } from 'src/components/Resources/Remove/ConfirmationStep'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { isDefined, isValidAction } from 'src/utils/type-guards'

interface VariableRemoveFormProps {
  projectId: string
  environmentId: string
  virtualHostId: string
  variableId: string
}

function VariableRemoveForm({
  projectId,
  environmentId,
  virtualHostId,
  variableId,
}: VariableRemoveFormProps) {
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
    data: variable,
    isLoading,
    remove,
    isSubmitting,
  } = useVariable({
    variableId: int(variableId),
  })

  const onSubmit = useCallback(() => {
    const onSuccess = (response: any) => {
      triggerNotification({
        resourceType: 'variable',
        operation: 'remove',
      })

      const actionId = response?.actionId
      if (isValidAction(actionId)) {
        navigate({
          to: `/actions/${String(actionId)}` as any,
        })
      } else {
        navigate({
          to: `/projects/${projectId}/environments/${environmentId}/virtual-hosts/${virtualHostId}`,
          hash: 'variables',
        })
      }
    }

    const onError = (response: SdkExceptions.ErrorResponseData) => {
      setError(response)
    }

    if (!remove) return

    remove(
      {
        resourceId: int(variableId)!,
      },
      onSuccess,
      onError
    )
  }, [
    remove,
    variableId,
    environmentId,
    projectId,
    virtualHostId,
    navigate,
    triggerNotification,
  ])

  const onCancel = useCallback(() => {
    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/virtual-hosts/${virtualHostId}`,
      hash: 'variables',
    })
  }, [
    navigate,
    projectId,
    environmentId,
    virtualHostId,
  ])

  const steppers: StepperDataProps<any>[] = [
    {
      label: 'Confirmation',
      component: (
        <ConfirmationStep
          cspName=""
          resource={{
            id: int(variableId),
            name: variable?.key ?? label.variable,
            type: 'variables',
            humanReadableType: label.variable,
            baseUrl: `/projects/${projectId}/environments/${environmentId}/virtual-hosts/${virtualHostId}`,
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

export { VariableRemoveForm }
export type { VariableRemoveFormProps }
