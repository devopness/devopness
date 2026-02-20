import React, { useState } from 'react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import { useEnvironment } from 'src/services/hooks/environment'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

import type { DetailsStepFormData as FormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'

interface EnvironmentFormProps {
  projectId: string
  environmentId?: string
  mode: 'add' | 'edit'
}

function EnvironmentForm({
  projectId,
  environmentId,
  mode,
}: EnvironmentFormProps) {
  const navigate = useNavigate()

  const projectIdInt = int(projectId)
  const environmentIdInt = environmentId ? int(environmentId) : undefined

  const isEditRoute = mode === 'edit'

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | undefined>(undefined)
  const { triggerNotification } = useNotifications()
  const {
    data: environment,
    create,
    update,
    isLoading: isLoadingEnvironment,
    isMutating,
  } = useEnvironment(environmentIdInt)
  const useFormMethods = useForm<FormData>()
  const [
    persistedProjectOnboarding,
    setPersistedProjectOnboarding,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')
  const projectOnBoarding = persistedProjectOnboarding.includes('true')

  const isLoading = isEditRoute && isLoadingEnvironment

  const onSubmit: SubmitHandler<FormData> = (data) => {
    const submitHandler = isEditRoute ? update : create

    submitHandler(
      {
        ...data,
        projectId: projectIdInt,
        id: environmentIdInt,
        type: data.type.value as SdkModels.EnvironmentType,
      },
      ({ data }) => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: isEditRoute ? 'update' : 'create',
          name: 'environment',
          provider_name: 'Devopness',
          id: environmentIdInt,
        })
        triggerNotification({
          resourceType: 'environment',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (projectOnBoarding) {
          setPersistedProjectOnboarding('false')
        }

        if (isEditRoute) {
          navigate({
            to: '/projects/$projectId/environments',
            params: { projectId },
          })
        } else if (isDefined(data?.id)) {
          navigate({
            to: '/projects/$projectId/environments/$environmentId',
            params: { projectId, environmentId: String(data.id) },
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
    navigate({
      to: '/projects/$projectId/environments',
      params: { projectId },
    })

  const steppers: StepperDataProps<FormData>[] = [
    {
      label: 'Details',
      component: <DetailsStep environment={environment} />,
      validateFields: [
        'type',
        'name',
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
      <FormProvider<FormData> {...useFormMethods}>
        <Steppers<FormData>
          useFormMethods={useFormMethods}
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
