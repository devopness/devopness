import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { Redirect, useNavigate, useParams } from '@reach/router'

import type { BuildAndDeployFormData } from './BuildAndDeployStep'
import { BuildAndDeployStep } from './BuildAndDeployStep'
import type { RepositoryStepFormData } from './RepositoryStep'
import { RepositoryStep } from './RepositoryStep'
import type { StackStepFormData } from './StackStep'
import { StackStep } from './StackStep'
import { Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import useApplication from 'src/services/hooks/application'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type MutateApplicationFormData = RepositoryStepFormData &
  StackStepFormData &
  BuildAndDeployFormData

type MutateApplicationPageProps = Pick<
  RouteParams,
  'environmentId' | 'applicationId'
>

function MutateApplication() {
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const { environmentId, applicationId } =
    useParams<MutateApplicationPageProps>()

  const isEditRoute = isDefined(applicationId)
  const navigate = useNavigate()
  const pathToRedirect = joinPaths([
    location.pathname as `/projects/:id/environments/:id/applications/${':id/edit' | 'add'}`,
    '../',
  ])

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const { triggerNotification } = useNotifications()
  const {
    data: application,
    create,
    update,
    isLoading: isLoadingApplication,
    isSubmitting,
  } = useApplication(int(applicationId))

  const submitForm: SubmitHandler<MutateApplicationFormData> = (formData) => {
    if (formData.credential_id?.value === 'add-credential') return

    const mutate = isEditRoute ? update : create

    mutate(
      {
        environmentId: int(environmentId),
        id: Number(applicationId),
        name: formData.name,
        credential_id: formData.credential_id.value,
        repository: formData.repository.value,
        programming_language: formData.programming_language.value.name,
        framework: formData.framework.value,
        engine_version: formData.engine_version.value,
        install_dependencies_command: formData.install_dependencies_command,
        build_command: formData.build_command,
        default_branch: application?.default_branch ?? 'main',
        deployments_keep: application?.deployments_keep ?? 1,
        root_directory: formData.root_directory ?? application?.root_directory,
        linked_resources:
          isDefined(linkedResourceType) && isDefined(linkedResourceId)
            ? [
                {
                  resource_type: linkedResourceType,
                  resource_id: linkedResourceId,
                },
              ]
            : undefined,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'application',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (
          !isEditRoute &&
          isDefined(linkedResourceType) &&
          isDefined(linkedResourceId)
        ) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/applications/add',
              '../..',
              `${linkedResourceType}s` as ':resourceType',
              String(linkedResourceId) as ':resourceId',
              '#applications',
            ])
          )
          return
        }

        if (isDefined(data?.id)) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/applications/add',
              '../',
              String(data.id) as ':applicationId',
            ])
          )
          return
        }

        navigate(pathToRedirect)
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()

  const useFormMethods = useForm<MutateApplicationFormData>({
    mode: 'onBlur',
  })

  const steppers: StepperDataProps<MutateApplicationFormData>[] = [
    {
      label: 'Repository',
      component: (
        <RepositoryStep
          application={application}
          environmentId={environmentId}
        />
      ),
      validateFields: [
        'credential_provider',
        'credential_id',
        'repository',
        'name',
      ],
    },
    {
      label: 'Build Stack',
      component: <StackStep application={application} />,
      validateFields: [
        'programming_language',
        'engine_version',
      ],
    },
    {
      label: 'Build and deploy',
      component: <BuildAndDeployStep application={application} />,
      validateFields: [
        'build_command',
        'framework',
        'install_dependencies_command',
      ],
    },
  ]

  const isLoading =
    (isEditRoute && isLoadingApplication) || isLoadingUserPermissions

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const mutatePermission = `application:${
    isEditRoute ? 'update' : 'create'
  }` as const satisfies Permission

  if (!isUserAllowedTo(mutatePermission)) {
    return (
      <Redirect
        noThrow
        replace
        to={pathToRedirect}
      />
    )
  }

  const onCancel = () => navigate(pathToRedirect)

  return (
    <Container noTopMargin>
      <FormProvider<MutateApplicationFormData> {...useFormMethods}>
        <Steppers<MutateApplicationFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={submitForm}
          onCancel={onCancel}
          submitting={isSubmitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { MutateApplication }
