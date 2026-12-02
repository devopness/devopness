import { useEffect, useMemo, useRef, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import {
  Container,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import queryString from 'query-string'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { useRoles } from 'src/services/hooks/roles'
import { useTeam } from 'src/services/hooks/team'
import {
  useOrganizationTeamMemberships,
  useTeamMemberships,
} from 'src/services/hooks/teams'
import { isDefined } from 'src/utils/type-guards'

import DetailsStep from './DetailsStep'
import { ReviewStep } from './ReviewStep'

interface TeamFormData {
  name: string
  role?: { value: number | string; label: string } | null
}

const ADD_ROLE_VALUE = 'add-new-role'

interface TeamFormProps {
  urlSlug: string
  teamId?: number
  mode: 'add' | 'edit'
}

function TeamForm({ urlSlug, teamId, mode }: TeamFormProps) {
  const isEditRoute = mode === 'edit'

  const navigate = useNavigate()

  const { triggerNotification } = useNotifications()

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<TeamFormData>({
    mode: 'onChange',
  })

  const {
    create,
    update,
    data: team,
    isSubmitting,
    isLoading: isLoadingTeam,
  } = useTeam(isEditRoute ? teamId : undefined)

  const {
    data: organizationMemberships,
    isLoading: isLoadingOrganizationMemberships,
  } = useTeamMemberships({
    teamId: isEditRoute ? teamId : undefined,
    filterBy: 'organization',
  })

  const {
    link,
    unlink,
    isMutating: isMutatingMembership,
  } = useOrganizationTeamMemberships()

  const {
    data: roles,
    isLoading: isLoadingRoles,
    mutate: mutateRoles,
  } = useRoles({
    urlSlug,
  })

  const currentRole = useMemo(
    () =>
      organizationMemberships.length > 0
        ? organizationMemberships[0].role
        : undefined,
    [organizationMemberships]
  )

  const roleOptions = useMemo(
    () => [
      ...roles.map(({ id, name }) => ({
        label: name,
        value: id,
      })),
      {
        label: `Add ${label.role}`,
        value: ADD_ROLE_VALUE,
        icon: 'add',
        isCreateLink: true,
      },
    ],
    [roles]
  )

  const fetchedRoleIdRef = useRef<number | null>(null)
  const [shouldEnableRoleEdit, setShouldEnableRoleEdit] = useState(
    mode === 'add'
  )

  // Handle role-id query parameter when returning from role creation
  useEffect(() => {
    if (isLoadingRoles) return

    const searchParams = queryString.parse(window.location.search)
    const roleIdFromQuery = searchParams['role-id']

    if (!roleIdFromQuery) return

    const roleId =
      typeof roleIdFromQuery === 'string' ? Number(roleIdFromQuery) : undefined

    if (!roleId) return

    const selectedRoleOption = roleOptions.find((r) => r.value === roleId)

    if (selectedRoleOption) {
      // Role found, set it and enable editing
      useFormMethods.setValue('role', selectedRoleOption)
      setShouldEnableRoleEdit(true)
      // Clear query param
      window.history.replaceState({}, '', window.location.pathname)
      fetchedRoleIdRef.current = null
    } else if (fetchedRoleIdRef.current !== roleId) {
      // Role not found yet, trigger refetch
      fetchedRoleIdRef.current = roleId
      mutateRoles()
    }
  }, [isLoadingRoles, roleOptions, useFormMethods, mutateRoles])

  const searchParams = queryString.parse(window.location.search)

  const navigateToTeams = () => {
    navigate({ to: '/@{$urlSlug}/teams', params: { urlSlug } })
  }

  const navigateToTheTeam = (teamId: number) => {
    navigate({ to: '/@{$urlSlug}/teams/$teamId', params: { urlSlug, teamId } })
  }

  const handleSuccessNavigation = (teamId: number) => {
    triggerNotification({
      resourceType: 'team',
      operation: isEditRoute ? 'edit' : 'add',
    })

    if (searchParams.returnTo && !isEditRoute) {
      const returnTo = searchParams.returnTo as string
      const separator = returnTo.includes('?') ? '&' : '?'
      navigate({ to: `${returnTo}${separator}team-id=${teamId}` })
      return
    }

    navigateToTheTeam(teamId)
  }

  const onSubmit = (formData: TeamFormData) => {
    if (isEditRoute && teamId) {
      const currentRoleId = currentRole?.id
      const roleValue = formData.role?.value
      // Only process if it's a number (actual role ID), not the "add-new-role" string
      const newRoleId = typeof roleValue === 'number' ? roleValue : undefined

      const handleRoleUpdate = () => {
        // No role change
        if (currentRoleId === newRoleId) {
          handleSuccessNavigation(teamId)
          return
        }

        // Unlink if role was cleared
        if (isDefined(currentRoleId) && !isDefined(newRoleId)) {
          unlink(
            { organizationId: urlSlug, teamId },
            () => handleSuccessNavigation(teamId),
            setFormError
          )
          return
        }

        // Link new role
        if (isDefined(newRoleId)) {
          link(
            { organizationId: urlSlug, teamId, roleId: newRoleId },
            () => handleSuccessNavigation(teamId),
            setFormError
          )
        }
      }

      update(
        {
          teamId,
          name: formData.name,
        },
        handleRoleUpdate,
        setFormError
      )
      return
    }

    // Add mode: create team then optionally link role
    const roleValue = formData.role?.value
    const roleId = typeof roleValue === 'number' ? roleValue : undefined

    create(
      {
        name: formData.name,
        organizationId: urlSlug,
      },
      (response) => {
        const newTeamId = response.data.id

        // Link role if selected
        if (isDefined(roleId)) {
          link(
            { organizationId: urlSlug, teamId: newTeamId, roleId },
            () => handleSuccessNavigation(newTeamId),
            setFormError
          )
          return
        }

        handleSuccessNavigation(newTeamId)
      },
      setFormError
    )
  }

  const onCancel = () => {
    if (searchParams.returnTo) {
      navigate({ to: searchParams.returnTo as string })
      return
    }

    if (isEditRoute && teamId) {
      navigateToTheTeam(teamId)
      return
    }

    navigateToTeams()
  }

  const isLoading =
    isLoadingRoles ||
    (isEditRoute && (isLoadingTeam || isLoadingOrganizationMemberships))

  if (isLoading) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Team',
      component: (
        <DetailsStep
          team={team}
          urlSlug={urlSlug}
          teamId={teamId}
          roleOptions={roleOptions}
          currentRoleId={currentRole?.id}
          isLoadingRoles={isLoadingRoles}
          mode={mode}
          shouldEnableRoleEdit={shouldEnableRoleEdit}
        />
      ),
      validateFields: ['name'],
    },
    {
      label: 'Review',
      component: (
        <ReviewStep
          teamName={team?.name}
          roles={roles}
        />
      ),
      validateFields: [],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm<TeamFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isSubmitting || isMutatingMembership}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export type { TeamFormData }
export { TeamForm }
