import { useEffect, useMemo, useState } from 'react'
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
import { useEnvironments } from 'src/services/hooks/environments'
import { useRoles } from 'src/services/hooks/roles'
import { useTeamMemberships } from 'src/services/hooks/teams'
import int from 'src/utils/int'

type LinkTeamToEnvironmentPageParams = Pick<RouteParams, 'projectId' | 'teamId'>

interface FormData {
  environment_id: { value: number | string; label: string }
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

function LinkTeamToEnvironment() {
  const { navigate } = useLocation()
  const { projectId, teamId } = useParams<LinkTeamToEnvironmentPageParams>()
  const { triggerNotification, notifyError } = useNotifications()

  const {
    data: environments,
    isLoading,
    error,
  } = useEnvironments({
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

  const backToTeamEnvironmentsList = (): void => {
    navigate('.././#environments')
  }

  const onSubmit = (data: FormData): void => {
    linkTeam(
      {
        teamId: int(teamId) as number,
        environmentId: int(data.environment_id.value) as number,
        roleId: int(data.role_id.value) as number,
      },
      () => {
        triggerNotification({
          resourceType: 'environment',
          operation: 'link',
        })
        backToTeamEnvironmentsList()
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
    'environment_id',
    'role_id',
  ])

  useEffect(() => {
    if (formValues.environment_id?.value === ADD_NEW_ID) {
      navigate(`/projects/${projectId}/environments/add/?returnPage=true`)
    }
    if (formValues.role_id?.value === ADD_NEW_ID) {
      navigate(`/projects/${projectId}/roles/add/?returnPage=true`)
    }
  }, [
    formValues,
    projectId,
    navigate,
  ])

  const environmentOptions = useMemo(
    () => [
      ...environments.map(({ name: label, id }) => ({
        label,
        value: String(id),
      })),
      getAddNewOption('Add environment'),
    ],
    [
      environments,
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
            title="Link an environment and assign a role to the team"
            subTitle="Make sure your project has environments and roles configured before linking them to this team."
          />

          {formErrors !== null && handleDisplayAlertError(formErrors)}

          <Label value="Environment" />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={environmentOptions}
                error={formState.errors?.environment_id}
                isLoading={false}
                {...controllerProps}
              />
            )}
            key="environment_id"
            name="environment_id"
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
                onClick={backToTeamEnvironmentsList}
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

export { LinkTeamToEnvironment }
