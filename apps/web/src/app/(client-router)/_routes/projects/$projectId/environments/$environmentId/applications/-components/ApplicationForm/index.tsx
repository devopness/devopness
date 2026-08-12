import React, { useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import useApplication from 'src/services/hooks/application'
import { useProject } from 'src/services/hooks/project'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import { ApplicationSetupStep } from './ApplicationSetupStep'
import type { BuildAndDeployFormData } from './BuildAndDeployStep'
import { BuildAndDeployStep } from './BuildAndDeployStep'
import type { RepositoryStepFormData } from './RepositoryStep'
import { RepositoryStep } from './RepositoryStep'
import { parseStackSelectionValue } from './stackSelection'
import type { StackStepFormData } from './StackStep'
import { StackStep } from './StackStep'

type MutateApplicationFormData = RepositoryStepFormData &
  StackStepFormData &
  BuildAndDeployFormData

interface ApplicationFormProps {
  projectId: number
  environmentId: number
  applicationId?: number
  mode: 'add' | 'edit'
}

function ApplicationForm({
  projectId,
  environmentId,
  applicationId,
  mode,
}: ApplicationFormProps) {
  const urlSearchParams = new URLSearchParams(window.location.search)
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const isEditRoute = mode === 'edit'
  const navigate = useNavigate()
  const pathToRedirect = isEditRoute
    ? `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`
    : `/projects/${projectId}/environments/${environmentId}/applications`

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const { triggerNotification } = useNotifications()
  const {
    data: application,
    create,
    update,
    isLoading: isLoadingApplication,
    isSubmitting,
  } = useApplication(applicationId)
  const { data: project } = useProject(projectId)

  const submitForm: SubmitHandler<MutateApplicationFormData> = (formData) => {
    if (typeof formData?.credential_id?.value !== 'number') return

    const mutate = isEditRoute ? update : create
    const selectedStack = parseStackSelectionValue(formData.stack_selection)
    const programmingLanguage = selectedStack?.programmingLanguage
    const framework = selectedStack?.framework

    if (!programmingLanguage || !framework) return

    const payload = {
      environmentId,
      ...(isEditRoute && applicationId ? { id: applicationId } : {}),
      name: formData.name,
      credential_id: formData.credential_id.value,
      repository: formData.repository.value,
      programming_language: programmingLanguage,
      framework,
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
    }

    mutate(
      payload as any,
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
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/${linkedResourceType}s/${linkedResourceId}#applications`,
          } as any)
          return
        }

        if (isDefined(data?.id)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/applications/${data.id}`,
          } as any)
          return
        }

        navigate({ to: pathToRedirect } as any)
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions({
      environmentId,
    })

  const useFormMethods = useForm<MutateApplicationFormData>({
    mode: 'onBlur',
  })

  const addSteppers: StepperDataProps<MutateApplicationFormData>[] = [
    {
      label: 'Application setup',
      component: <ApplicationSetupStep />,
      validateFields: [],
    },
    {
      label: 'Stack',
      component: <StackStep application={application} />,
      validateFields: ['stack_selection'],
    },
    {
      label: 'Repository',
      component: (
        <RepositoryStep
          application={application}
          projectId={projectId}
          environmentId={environmentId}
          organizationSlug={project?.organization?.url_slug}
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
      label: 'Build and deploy',
      component: <BuildAndDeployStep application={application} />,
      validateFields: [
        'engine_version',
        'build_command',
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
        to={pathToRedirect}
        replace
      />
    )
  }

  const onCancel = () => navigate({ to: pathToRedirect } as any)

  return (
    <Container noTopMargin>
      <FormProvider<MutateApplicationFormData> {...useFormMethods}>
        <Steppers<MutateApplicationFormData>
          useFormMethods={useFormMethods}
          steppersData={isEditRoute ? addSteppers.slice(1) : addSteppers}
          onSubmit={submitForm}
          onCancel={onCancel}
          submitting={isSubmitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { ApplicationForm }
