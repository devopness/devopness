import { useEffect, useMemo, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import {
  FormText,
  Container,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import queryString from 'query-string'
import type { Control } from 'react-hook-form-v7'
import { FormProvider, useForm, useWatch } from 'react-hook-form-v7'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import { useEnvironment } from 'src/services/hooks/environment'
import { useProject } from 'src/services/hooks/project'
import { useRoles } from 'src/services/hooks/roles'
import { useTeams } from 'src/services/hooks/teamList'
import {
  useEnvironmentTeamMemberships,
  useProjectTeamMemberships,
} from 'src/services/hooks/teams'

import { ReviewStep } from './ReviewStep'
import { RoleSelector } from './RoleSelector'
import { TeamSelector } from './TeamSelector'
import {
  ADD_NEW_OPTION_ID,
  createAddNewOption,
  getSubtitleForContext,
  getTitleForContext,
  getValidationFields,
} from './types'
import type { LinkFormResourceLevel, ResourceToTeamFormData } from './types'

interface LinkResourceToTeamProps {
  resourceLevel: LinkFormResourceLevel
  projectId: number
  environmentId?: number
  urlSlug?: string
}

export function LinkResourceToTeam(props: LinkResourceToTeamProps) {
  const navigate = useNavigate()
  const { triggerNotification, notifyError } = useNotifications()

  const form = useForm<ResourceToTeamFormData>({
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const formData = useFormData(props, form.control)

  const projectMemberships = useProjectTeamMemberships({
    projectId: props.resourceLevel === 'PROJECT' ? props.projectId : undefined,
  })

  const environmentMemberships = useEnvironmentTeamMemberships({
    environmentId:
      props.resourceLevel === 'ENVIRONMENT' ? props.environmentId : undefined,
  })

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const fieldList = Object.keys(form.getValues())
  useFormError(
    formData.errors.teams || formData.errors.roles,
    form.setError,
    fieldList
  )

  const teamIdValue = useWatch<ResourceToTeamFormData, 'team_id'>({
    name: 'team_id',
    control: form.control,
  })
  const roleIdValue = useWatch<ResourceToTeamFormData, 'role_id'>({
    name: 'role_id',
    control: form.control,
  })

  const selectedTeam = useSelectedById(formData.data.teams, teamIdValue?.value)
  const selectedRole = useSelectedById(formData.data.roles, roleIdValue?.value)

  const navigateToSuccess = () => {
    if (props.resourceLevel === 'PROJECT') {
      navigate({
        to: '/projects/$projectId',
        params: { projectId: props.projectId },
        hash: 'teams',
      })
      return
    }

    navigate({
      to: '/projects/$projectId/environments/$environmentId',
      params: {
        projectId: props.projectId,
        environmentId: props.environmentId!,
      },
      hash: 'teams',
    })
  }

  const getReturnPath = (): string => {
    return props.resourceLevel === 'ENVIRONMENT'
      ? `/projects/${props.projectId}/environments/${props.environmentId}/teams/link`
      : `/projects/${props.projectId}/teams/link`
  }

  useEffect(() => {
    if (!formData.organizationSlug || !teamIdValue?.value) return
    if (teamIdValue.value !== ADD_NEW_OPTION_ID) return

    const returnTo = getReturnPath()
    const queryParams = queryString.stringify({ returnTo })
    navigate({ to: `/@${formData.organizationSlug}/teams/add?${queryParams}` })
  }, [teamIdValue, formData.organizationSlug])

  useEffect(() => {
    if (!formData.organizationSlug || !roleIdValue?.value) return
    if (roleIdValue.value !== ADD_NEW_OPTION_ID) return

    const returnTo = getReturnPath()
    const queryParams = queryString.stringify({ returnTo })
    navigate({ to: `/@${formData.organizationSlug}/roles/add?${queryParams}` })
  }, [roleIdValue, formData.organizationSlug])

  // Handle team-id query parameter when returning from team creation
  useEffect(() => {
    if (formData.loading.teams) return

    const searchParams = queryString.parse(window.location.search)
    const teamIdFromQuery = searchParams['team-id']

    if (!teamIdFromQuery) return

    const teamId =
      typeof teamIdFromQuery === 'string' ? Number(teamIdFromQuery) : undefined

    if (!teamId) return

    const selectedTeamOption = formData.options.teams.find(
      (t) => t.value === String(teamId)
    )

    if (selectedTeamOption) {
      form.setValue('team_id', selectedTeamOption)
      // Clear query param
      window.history.replaceState({}, '', window.location.pathname)
    }
  }, [formData.loading.teams, formData.options.teams, form])

  // Handle role-id query parameter when returning from role creation
  useEffect(() => {
    if (formData.loading.roles) return

    const searchParams = queryString.parse(window.location.search)
    const roleIdFromQuery = searchParams['role-id']

    if (!roleIdFromQuery) return

    const roleId =
      typeof roleIdFromQuery === 'string' ? Number(roleIdFromQuery) : undefined

    if (!roleId) return

    const selectedRoleOption = formData.options.roles.find(
      (r) => r.value === String(roleId)
    )

    if (selectedRoleOption) {
      form.setValue('role_id', selectedRoleOption)
      // Clear query param
      window.history.replaceState({}, '', window.location.pathname)
    }
  }, [formData.loading.roles, formData.options.roles, form])

  const handleSubmit = (data: ResourceToTeamFormData) => {
    const teamId = Number(data.team_id.value)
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

    if (props.resourceLevel === 'PROJECT') {
      projectMemberships.link(
        { projectId: props.projectId, teamId, roleId },
        onSuccess,
        onError
      )
      return
    }

    environmentMemberships.link(
      { environmentId: props.environmentId!, teamId, roleId },
      onSuccess,
      onError
    )
  }

  const renderConfigStep = () => (
    <>
      <FormText
        title={getTitleForContext('RESOURCE_TO_TEAM', props.resourceLevel)}
        subTitle={getSubtitleForContext(
          'RESOURCE_TO_TEAM',
          props.resourceLevel
        )}
      />
      <TeamSelector
        teamOptions={formData.options.teams}
        isLoading={formData.loading.teams}
      />
      <RoleSelector
        roleOptions={formData.options.roles}
        isLoading={formData.loading.roles}
      />
    </>
  )

  const renderReviewStep = () => (
    <ReviewStep
      isLoading={formData.loading.any}
      resourceLevel={props.resourceLevel}
      context="RESOURCE_TO_TEAM"
      selectedProject={formData.selectedProject}
      selectedEnvironment={formData.selectedEnvironment}
      selectedTeam={selectedTeam}
      selectedRole={selectedRole}
    />
  )

  if (!formData.organizationSlug) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  const steps: StepperDataProps[] = [
    {
      label: 'Link Configuration',
      component: renderConfigStep(),
      validateFields: getValidationFields(
        'RESOURCE_TO_TEAM',
        props.resourceLevel
      ),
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
        <MultiStepForm<ResourceToTeamFormData>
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

function useFormData(
  props: LinkResourceToTeamProps,
  control: Control<ResourceToTeamFormData>
) {
  const { data: project } = useProject(
    !props.urlSlug && props.projectId ? props.projectId : undefined
  )
  const { data: environment } = useEnvironment(
    props.resourceLevel === 'ENVIRONMENT' ? props.environmentId : undefined
  )
  const resolvedUrlSlug = props.urlSlug || project?.organization?.url_slug

  const teamsQuery = useTeams({ urlSlug: resolvedUrlSlug })
  const rolesQuery = useRoles({ urlSlug: resolvedUrlSlug })

  const options = useMemo(
    () => ({
      teams: [
        ...(teamsQuery.data?.map(({ name: label, id }) => ({
          label,
          value: String(id),
        })) ?? []),
        createAddNewOption('Add team'),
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
    [teamsQuery.data, rolesQuery.data]
  )

  return {
    organizationSlug: resolvedUrlSlug,
    selectedProject: project,
    selectedEnvironment: environment,
    data: {
      teams: teamsQuery.data ?? [],
      roles: rolesQuery.data ?? [],
    },
    options,
    loading: {
      teams: teamsQuery.isLoading,
      roles: rolesQuery.isLoading,
      any: rolesQuery.isLoading || teamsQuery.isLoading,
    },
    errors: {
      teams: teamsQuery.error,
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
