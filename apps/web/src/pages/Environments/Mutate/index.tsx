import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { DetailsStepFormData as FormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import { useEnvironment } from 'src/services/hooks/environment'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type MutateEnvironmentParams = Pick<RouteParams, 'projectId' | 'environmentId'>

function MutateEnvironment() {
  const { projectId, environmentId } = useParams<MutateEnvironmentParams>()
  const { navigate } = useLocation()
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
  } = useEnvironment(int(environmentId))
  const useFormMethods = useForm<FormData>()
  const [
    persistedProjectOnboarding,
    setPersistedProjectOnboarding,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')
  const projectOnBoarding = persistedProjectOnboarding.includes('true')

  const isEditRoute = isDefined(environmentId)
  const isLoading = isEditRoute && isLoadingEnvironment
  const pathToRedirect = joinPaths([
    location.pathname as `/projects/:id/environments/${'add' | ':id/edit'}`,
    '../',
  ])

  const onSubmit: SubmitHandler<FormData> = (data) => {
    const submitHandler = isEditRoute ? update : create

    submitHandler(
      {
        ...data,
        projectId: int(projectId),
        id: int(environmentId),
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

        navigate(
          isDefined(data?.id)
            ? joinPaths([
                location.pathname as '/projects/:id/environments/add',
                '../',
                String(data.id) as ':environmentId',
              ])
            : pathToRedirect
        )
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const onCancel = () => navigate(pathToRedirect)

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

export { MutateEnvironment }
