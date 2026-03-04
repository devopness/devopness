// TODO: This component is no longer used, and to be removed in a follow-up PR
import { useEffect, useMemo, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { Alert, Label } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { Button, Container, Text } from 'src/components/Forms'
import Select from 'src/components/Forms/Select'
import { useNotifications } from 'src/hooks/notification'
import useFormError, { parseApiError } from 'src/hooks/useFormError'
import { useRoles } from 'src/services/hooks/roles'
import { useTeams } from 'src/services/hooks/teamList'
import useTeamMemberships from 'src/services/hooks/teamMembershipList'

import { CancelButton, ConfirmButton, GridButtons } from './index.styled'

interface FormData {
  team_id: { value: number | string; label: string }
  role_id: { value: number | string; label: string }
}

const ADD_NEW_ID = 'ADD_NEW'
const getAddNewOption = (label: string) => ({
  label: label,
  value: ADD_NEW_ID,
  isCreateLink: true,
  icon: 'add',
})

const handleDisplayAlertError = (errors: SdkExceptions.ErrorResponseData) => {
  if (errors.message) {
    return (
      <Alert
        type="error"
        alertDescription={errors.message}
      />
    )
  }
}

function EnvironmentTeamLinkForm() {
  const navigate = useNavigate()
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/teams/link/',
  })
  const { triggerNotification, notifyError } = useNotifications()
  const {
    data: teams,
    isLoading,
    error,
  } = useTeams({
    projectId: projectId,
  } as any)
  const {} = useTeamMemberships()
  const { data: roles } = useRoles({
    projectId: projectId,
  } as any)
  const [
    formErrors,
    setFormErrors,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const useFormMethods = useForm<FormData>()
  const { handleSubmit, formState, getValues, setError, control, watch } =
    useFormMethods

  const fieldList: string[] = Object.keys(getValues())
  useFormError(error, setError, fieldList)

  const backToMembershipList = (): void => {
    navigate({
      to: '/projects/$projectId/environments/$environmentId',
      params: { projectId, environmentId },
      hash: 'teams',
    })
  }

  const linkTeam = (...args: any): any => {}

  const onSubmit = (data: FormData): void => {
    linkTeam(
      {
        environmentId: environmentId,
        teamId: data.team_id.value as number,
        roleId: data.role_id.value as number,
      },
      () => {
        triggerNotification({
          resourceType: 'team',
          operation: 'link',
        })
        backToMembershipList()
      },
      (error: any) => {
        if (error?.message) {
          const parsedError = parseApiError(error)
          setError(...parsedError.fieldError)
        }
        setFormErrors(error)
        notifyError(error.message)
      }
    )
  }

  const formValues = watch([
    'team_id',
    'role_id',
  ])
  useEffect(() => {
    if (formValues.team_id?.value === ADD_NEW_ID) {
      navigate({
        to: '/projects/$projectId/teams/add',
        params: { projectId },
        search: {
          returnTo: `/projects/${projectId}/environments/${environmentId}/teams/link`,
        },
      } as any)
    }
    if (formValues.role_id?.value === ADD_NEW_ID) {
      navigate({
        to: '/projects/$projectId/roles/add',
        params: { projectId },
        search: {
          returnTo: `/projects/${projectId}/environments/${environmentId}/teams/link`,
        },
      } as any)
    }
  }, [
    formValues,
    projectId,
    navigate,
  ])

  const teamOptions = useMemo(
    () => [
      ...teams.map(({ name: label, id }) => ({
        label,
        value: String(id),
      })),
      getAddNewOption('Add team'),
    ],
    [
      teams,
    ]
  )
  const roleOptions = useMemo(
    () => [
      ...roles.map(({ name: label, description: labelDescription, id }) => ({
        label,
        labelDescription,
        value: String(id),
      })),
      getAddNewOption('Create a new role'),
    ],
    [
      roles,
    ]
  )

  return (
    <FormProvider {...useFormMethods}>
      <Container>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Text
            title="Link a team and manage its role in the environment"
            subTitle={
              'Make sure your project has teams added, invited team members and roles configured to link to the environment you want.'
            }
          />
          {formErrors !== null && handleDisplayAlertError(formErrors)}
          <Label value="Team" />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={teamOptions}
                error={formState.errors?.team_id}
                isLoading={false}
                {...controllerProps}
              />
            )}
            key="team_id"
            name="team_id"
            rules={{
              required: true,
            }}
            defaultValue={null}
          />
          <Label value="Role" />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={roleOptions}
                error={formState.errors?.role_id}
                isLoading={false}
                {...controllerProps}
              />
            )}
            key="role_id"
            name="role_id"
            rules={{
              required: true,
            }}
            defaultValue={null}
          />
          <GridButtons>
            <CancelButton>
              <Button
                type="button"
                buttonType="outlinedSecondary"
                onClick={backToMembershipList}
                disabled={isLoading}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button
                type="submit"
                disabled={isLoading}
                loading={isLoading}
              >
                CONFIRM
              </Button>
            </ConfirmButton>
          </GridButtons>
        </form>
      </Container>
    </FormProvider>
  )
}

export { EnvironmentTeamLinkForm }
