import { useState } from 'react'
import { Container } from '@devopness/ui-react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import {
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import { useEnvironment } from 'src/services/hooks/environment'
import { isDefined } from 'src/utils/typeGuards'

import type { DetailsStepFormData as FormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'

interface EnvironmentFormProps {
  projectId: number
  environmentId?: number
  mode: 'add' | 'edit'
}

function EnvironmentForm({
  projectId,
  environmentId,
  mode,
}: EnvironmentFormProps) {
  const navigate = useNavigate()

  const isEditRoute = mode === 'edit'

  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | undefined
  >(undefined)
  const { triggerNotification } = useNotifications()
  const {
    data: environment,
    create,
    update,
    isLoading: isLoadingEnvironment,
    isMutating,
  } = useEnvironment(environmentId)
  const useFormMethods = useForm<FormData>()
  const [persistedProjectOnboarding, setPersistedProjectOnboarding] =
    usePersistedLocalStorage('@project_on_boarding', 'false')
  const projectOnBoarding = persistedProjectOnboarding.includes('true')

  const isLoading = isEditRoute && isLoadingEnvironment

  const onSubmit: SubmitHandler<FormData> = (data) => {
    const submitHandler = isEditRoute ? update : create

    submitHandler(
      {
        ...data,
        projectId: projectId,
        id: environmentId,
        type: data.type.value as SdkModels.EnvironmentType,
      },
      ({ data }) => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: isEditRoute ? 'update' : 'create',
          name: 'environment',
          provider_name: 'Devopness',
          id: environmentId,
        })
        triggerNotification({
          resourceType: 'environment',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (projectOnBoarding) {
          setPersistedProjectOnboarding('false')
        }

        if (isEditRoute && isDefined(environmentId)) {
          navigate({
            to: '/projects/$projectId/environments/$environmentId',
            params: { projectId, environmentId },
          })
        } else if (isDefined(data?.id)) {
          navigate({
            to: '/projects/$projectId/environments/$environmentId',
            params: { projectId, environmentId: data.id },
          })
        } else {
          navigate({
            to: '/projects/$projectId/environments',
            params: { projectId },
          })
        }
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const onCancel = () =>
    isEditRoute && isDefined(environmentId)
      ? navigate({
          to: '/projects/$projectId/environments/$environmentId',
          params: { projectId, environmentId },
        })
      : navigate({
          to: '/projects/$projectId/environments',
          params: { projectId },
        })

  const steppers: StepperDataProps[] = [
    {
      label: 'Details',
      component: (
        <DetailsStep
          isEditRoute={isEditRoute}
          environment={environment}
        />
      ),
      validateFields: ['type', 'name'],
    },
  ]

  if (isLoading) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<FormData> {...useFormMethods}>
        <MultiStepForm<FormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppers}
          onSubmit={onSubmit}
          submitting={isMutating}
          onCancel={onCancel}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { EnvironmentForm }
