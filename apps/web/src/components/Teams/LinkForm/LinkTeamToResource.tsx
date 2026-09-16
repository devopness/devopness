import { useEffect, useMemo, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import {
  FormText as Text,
  Container,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import type { Control } from 'react-hook-form'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import { useEnvironments } from 'src/services/hooks/environments'
import { useProjects } from 'src/services/hooks/projects'
import { useRoles } from 'src/services/hooks/roles'
import {
  useEnvironmentTeamMemberships,
  useProjectTeamMemberships,
} from 'src/services/hooks/teams'
import int from 'src/utils/int'

import { EnvironmentSelector } from './EnvironmentSelector'
import { ProjectSelector } from './ProjectSelector'
import { ReviewStep } from './ReviewStep'
import { RoleSelector } from './RoleSelector'
import {
  ADD_NEW_OPTION_ID,
  createAddNewOption,
  getSubtitleForContext,
  getTitleForContext,
  getValidationFields,
} from './types'
import type { LinkFormResourceLevel, TeamToResourceFormData } from './types'

interface LinkTeamToResourceProps {
  resourceLevel: LinkFormResourceLevel
  teamId: number
  urlSlug: string
}

export function LinkTeamToResource({
  resourceLevel,
  teamId,
  urlSlug,
}: LinkTeamToResourceProps) {
  const navigate = useNavigate()
  const { triggerNotification, notifyError } = useNotifications()

  const form = useForm<TeamToResourceFormData>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const formData = useFormData({
    resourceLevel,
    teamId,
    urlSlug,
    control: form.control,
  })

  const projectMemberships = useProjectTeamMemberships({})
  const environmentMemberships = useEnvironmentTeamMemberships({})

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const fieldList = Object.keys(form.getValues())
  useFormError(
    formData.errors.projects ||
      formData.errors.environments ||
      formData.errors.roles,
    form.setError,
    fieldList
  )

  const projectIdValue = useWatch({
    name: 'project_id',
    control: form.control,
  }) as { value: string } | undefined

  const environmentIdValue = useWatch({
    name: 'environment_id',
    control: form.control,
  }) as { value: string } | undefined

  const roleIdValue = useWatch({ name: 'role_id', control: form.control }) as
    | { value: string }
    | undefined

  const selectedProject = useSelectedById(
    formData.data.projects,
    projectIdValue?.value
  )

  const selectedEnvironment = useSelectedById(
    formData.data.environments,
    environmentIdValue?.value
  )

  const selectedRole = useSelectedById(formData.data.roles, roleIdValue?.value)

  const navigateToSuccess = () => {
    navigate({
      to: '/@{$urlSlug}/teams/$teamId',
      params: {
        urlSlug,
        teamId,
      },
      hash: resourceLevel === 'PROJECT' ? 'projects' : 'environments',
    })
  }

  const getReturnPath = (): string => {
    return resourceLevel === 'ENVIRONMENT'
      ? `/@${urlSlug}/teams/${teamId}/environments/link`
      : `/@${urlSlug}/teams/${teamId}/projects/link`
  }

  useEffect(() => {
    if (!roleIdValue?.value) return
    if (roleIdValue.value !== ADD_NEW_OPTION_ID) return

    navigate({
      to: '/@{$urlSlug}/roles/add',
      params: { urlSlug },
      search: { returnTo: getReturnPath() },
    })
  }, [roleIdValue])

  useEffect(() => {
    if (!projectIdValue?.value) return
    if (projectIdValue.value !== ADD_NEW_OPTION_ID) return

    navigate({
      to: '/@{$urlSlug}/projects/add',
      params: { urlSlug },
      search: { returnTo: getReturnPath() },
    })
  }, [projectIdValue])

  const handleSubmit = (data: TeamToResourceFormData) => {
    const selectedProjectId = Number(data.project_id.value)
    const roleId = Number(data.role_id.value)

    const onSuccess = () => {
      triggerNotification({ resourceType: 'team', operation: 'link' })
      navigateToSuccess()
    }

    const onError = (error: SdkExceptions.ApiError<unknown>) => {
      setFormError(
        error.response?.data as SdkExceptions.ErrorResponseData | null
      )
      notifyError(error.message)
    }

    if (resourceLevel === 'PROJECT') {
      projectMemberships.link(
        { projectId: selectedProjectId, teamId: teamId, roleId },
        onSuccess,
        onError
      )
      return
    }

    const selectedEnvironmentId = Number(data.environment_id!.value)
    environmentMemberships.link(
      { environmentId: selectedEnvironmentId, teamId: teamId, roleId },
      onSuccess,
      onError
    )
  }

  const renderConfigStep = () => (
    <>
      <Text
        title={getTitleForContext('TEAM_TO_RESOURCE', resourceLevel)}
        subTitle={getSubtitleForContext('TEAM_TO_RESOURCE', resourceLevel)}
      />
      <ProjectSelector
        projectOptions={formData.options.projects}
        isLoading={formData.loading.projects}
      />
      {resourceLevel === 'ENVIRONMENT' && (
        <EnvironmentSelector
          environmentOptions={formData.options.environments}
          isLoading={formData.loading.environments}
          disabled={!projectIdValue}
        />
      )}
      <RoleSelector
        roleOptions={formData.options.roles}
        isLoading={formData.loading.roles}
      />
    </>
  )

  const renderReviewStep = () => (
    <ReviewStep
      isLoading={formData.loading.any}
      resourceLevel={resourceLevel}
      context="TEAM_TO_RESOURCE"
      selectedProject={selectedProject}
      selectedEnvironment={selectedEnvironment}
      selectedRole={selectedRole}
    />
  )

  if (!formData.organizationSlug) {
    return <FormLoading />
  }

  const steps: StepperDataProps[] = [
    {
      label: 'Link Configuration',
      component: renderConfigStep(),
      validateFields: getValidationFields('TEAM_TO_RESOURCE', resourceLevel),
    },
    {
      label: 'Review & Confirm',
      component: renderReviewStep(),
      validateFields: [],
    },
  ]

  const isMutating =
    projectMemberships.isMutating || environmentMemberships.isMutating

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...form}>
        <MultiStepForm<TeamToResourceFormData>
          getValues={form.getValues}
          trigger={form.trigger}
          setError={form.setError}
          errors={form.formState.errors}
          clearErrors={form.clearErrors}
          handleSubmit={form.handleSubmit}
          steppersData={steps}
          onSubmit={handleSubmit}
          onCancel={navigateToSuccess}
          submitting={isMutating}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

function useFormData({
  resourceLevel,
  urlSlug,
  control,
}: LinkTeamToResourceProps & {
  control: Control<TeamToResourceFormData>
}) {
  const projectsQuery = useProjects({
    shouldFetch: true,
    ownerSlug: urlSlug,
  })

  const rolesQuery = useRoles({ urlSlug })

  const selectedProjectId = useWatch({ name: 'project_id', control })

  const isSelectOption = (value: unknown): value is { value: string } =>
    typeof value === 'object' &&
    value !== null &&
    'value' in value &&
    typeof (value as { value: unknown }).value === 'string'

  const projectId =
    resourceLevel === 'ENVIRONMENT' && isSelectOption(selectedProjectId)
      ? int(selectedProjectId.value)
      : undefined

  const environmentsQuery = useEnvironments({ projectId })

  const options = useMemo(
    () => ({
      projects: [
        ...(projectsQuery.data?.map(({ name: label, id }) => ({
          label,
          value: String(id),
        })) ?? []),
        createAddNewOption('Add project'),
      ],
      environments: [
        ...(environmentsQuery.data?.map(({ name: label, id }) => ({
          label,
          value: String(id),
        })) ?? []),
        createAddNewOption('Add environment'),
      ],
      roles: [
        ...(rolesQuery.data?.map(
          ({ name: label, description: labelDescription, id }) => ({
            label,
            labelDescription,
            value: String(id),
          })
        ) ?? []),
        createAddNewOption('Add role'),
      ],
    }),
    [projectsQuery.data, environmentsQuery.data, rolesQuery.data]
  )

  return {
    organizationSlug: urlSlug,
    data: {
      projects: projectsQuery.data ?? [],
      environments: environmentsQuery.data ?? [],
      roles: rolesQuery.data ?? [],
    },
    options,
    loading: {
      projects: projectsQuery.isLoading,
      environments: environmentsQuery.isLoading,
      roles: rolesQuery.isLoading,
      any: rolesQuery.isLoading || projectsQuery.isLoading,
    },
    errors: {
      projects: projectsQuery.error,
      environments: environmentsQuery.error,
      roles: rolesQuery.error,
    },
  }
}

function useSelectedById<T extends { id: number }>(
  items: T[],
  id: string | undefined
) {
  return useMemo(
    () => items.find((item) => String(item.id) === String(id)),
    [items, id]
  )
}
