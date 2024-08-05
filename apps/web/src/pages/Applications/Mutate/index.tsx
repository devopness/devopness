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
  const { environmentId, applicationId } =
    useParams<MutateApplicationPageProps>()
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
    if (formData.source_provider?.value === 'redirect') return

    const mutate = isDefined(applicationId) ? update : create

    mutate(
      {
        environmentId: int(environmentId),
        id: Number(applicationId),
        name: formData.name,
        source_provider_id: formData.source_provider.value.id,
        repository: formData.repository.value,
        programming_language: formData.programming_language.value.language,
        framework: formData.programming_language.value.framework,
        engine_version: formData.engine_version.value,
        install_dependencies_command: formData.install_dependencies_command,
        build_command: formData.build_command,
        default_branch: application?.default_branch ?? 'master',
        deployments_keep: application?.deployments_keep ?? 1,
        root_directory: formData.root_directory ?? application?.root_directory,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'application',
          operation: isDefined(applicationId) ? 'edit' : 'add',
        })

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
      component: <RepositoryStep application={application} />,
      validateFields: [
        'source_provider',
        // TODO: TL;DR keep this commented, because validateFields re-runs validations and repository validation is slow
        //
        // while running validations, validateFields blocks the user navigation to next step without visual feedback,
        // seeming like the form froze; and since repository validation now fetches data from API, its costly to
        // validate twice or more (depending on how many times the user clicks the step's next button).
        //
        // Steppers component can be updated to fetch validation errors from formContext,
        // and avoid re-running costly validations or, at least, updated to:
        //
        // 1. loading spinner on next button
        // 2. disable next button while revalidating data
        //
        // Until resolved, its recommended to keep this commented
        //
        // 'repository',
        'name',
      ],
    },
    {
      label: 'Stack',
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
        'install_dependencies_command',
        'build_command',
      ],
    },
  ]

  const isLoading =
    (isDefined(applicationId) && isLoadingApplication) ||
    isLoadingUserPermissions

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const mutatePermission = `application:${
    isDefined(applicationId) ? 'update' : 'create'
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
