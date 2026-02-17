import React, { useState } from 'react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useLocation, useNavigate, useParams } from '@tanstack/react-router'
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

function EnvironmentForm() {
  const location = useLocation()
  const navigate = useNavigate()

  // Detect if this is an edit route based on the URL path
  const isEditRoute = location.pathname.includes('/edit')

  // Get parameters - use appropriate route definition based on context
  const params = useParams({
    from: isEditRoute
      ? '/projects/$projectId/environments/$environmentId/edit/'
      : '/projects/$projectId/environments/add/',
  })

  const projectId = int(params.projectId)
  const environmentId =
    'environmentId' in params ? int(params.environmentId) : undefined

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
  } = useEnvironment(environmentId)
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
        projectId,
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

        if (isEditRoute) {
          navigate({
            to: '/projects/$projectId/environments',
            params: { projectId: params.projectId },
          })
        } else if (isDefined(data?.id)) {
          navigate({
            to: '/projects/$projectId/environments/$environmentId',
            params: {
              projectId: params.projectId,
              environmentId: String(data.id),
            },
          })
        } else {
          navigate({
            to: '/projects/$projectId/environments',
            params: { projectId: params.projectId },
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
      params: { projectId: params.projectId },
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
