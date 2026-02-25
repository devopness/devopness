import { useCallback, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { ConfirmationStep } from 'src/components/Resources/Remove/ConfirmationStep'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import int from 'src/utils/int'
import { isDefined, isValidAction } from 'src/utils/type-guards'

interface ConfigFileRemoveFormProps {
  projectId: string
  environmentId: string
  applicationId: string
  fileId: string
}

function ConfigFileRemoveForm({
  projectId,
  environmentId,
  applicationId,
  fileId,
}: ConfigFileRemoveFormProps) {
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
    data: configFile,
    isLoading,
    remove,
    isSubmitting,
  } = useConfigFile({
    variableId: int(fileId),
  })

  const onSubmit = useCallback(() => {
    const onSuccess = (response: any) => {
      triggerNotification({
        resourceType: 'file',
        operation: 'remove',
      })

      const actionId = response?.actionId
      if (isValidAction(actionId)) {
        navigate({
          to: `/actions/${String(actionId)}` as any,
        })
      } else {
        navigate({
          to: `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`,
          hash: 'files',
        })
      }
    }

    const onError = (response: SdkExceptions.ErrorResponseData) => {
      setError(response)
    }

    if (!remove) return

    remove(
      {
        resourceId: int(fileId)!,
      },
      onSuccess,
      onError
    )
  }, [
    remove,
    fileId,
    environmentId,
    projectId,
    applicationId,
    navigate,
    triggerNotification,
  ])

  const onCancel = useCallback(() => {
    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`,
      hash: 'files',
    })
  }, [
    navigate,
    projectId,
    environmentId,
    applicationId,
  ])

  const steppers: StepperDataProps<any>[] = [
    {
      label: 'Confirmation',
      component: (
        <ConfirmationStep
          cspName=""
          resource={{
            id: int(fileId),
            name: configFile?.key ?? label.file,
            type: 'files',
            humanReadableType: label.file,
            baseUrl: `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`,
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

export { ConfigFileRemoveForm }
export type { ConfigFileRemoveFormProps }
