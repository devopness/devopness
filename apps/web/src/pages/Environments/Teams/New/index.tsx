import React, { useEffect, useMemo, useState } from 'react'
import { useForm, Controller, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { Alert, Label } from '@devopness/ui-react'
import { useParams } from '@reach/router'

import { GridButtons, CancelButton, ConfirmButton } from './styled'
import { Text, Container, Button } from 'src/components/Forms'
import Select from 'src/components/Forms/Select'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import useFormError, { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import { useRoles } from 'src/services/hooks/roles'
import { useTeams } from 'src/services/hooks/teamList'
import useTeamMemberships from 'src/services/hooks/teamMembershipList'
import int from 'src/utils/int'

type NewTeamMembershipPageParams = Pick<
  RouteParams,
  'projectId' | 'environmentId'
>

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

function NewTeamMembership() {
  const { navigate } = useLocation()
  const { projectId, environmentId } = useParams<NewTeamMembershipPageParams>()
  const { triggerNotification, notifyError } = useNotifications()
  const {
    data: teams,
    isLoading,
    error,
  } = useTeams({
    projectId: int(projectId),
  })
  const { linkTeam } = useTeamMemberships()
  const { data: roles } = useRoles({
    projectId: int(projectId),
  })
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
    navigate('../')
  }

  const onSubmit = (data: FormData): void => {
    linkTeam(
      {
        environmentId: int(environmentId) as number,
        teamId: data.team_id.value as number,
        roleId: data.role_id.value as number,
      },
      () => {
        triggerNotification({
          resourceType: 'team-membership',
          operation: 'add',
        })
        backToMembershipList()
      },
      (error) => {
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
      navigate(`/projects/${projectId}/teams/add/?returnPage=true`)
    }
    if (formValues.role_id?.value === ADD_NEW_ID) {
      navigate(`/projects/${projectId}/roles/add/?returnPage=true`)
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
      getAddNewOption('Add role'),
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
            title="Add a team and manage its role in the environment"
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

export { NewTeamMembership }
