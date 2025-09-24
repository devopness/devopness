import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import { Alert, Label } from '@devopness/ui-react'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { GridButtons, CancelButton, ConfirmButton } from './styled'
import { Text, Input, Container, Button } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import { useTeam } from 'src/services/hooks/team'
import int from 'src/utils/int'

interface FormData {
  type: {
    label: string
    value: any
  }
  name: string
}

type EditTeamPageParams = Pick<RouteParams, 'projectId' | 'teamId'>

function EditTeam() {
  const { teamId, projectId } = useParams<EditTeamPageParams>()
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const [
    formError,
    setFormError,
  ] = useState<null | {
    field: string
    apiMessage: string
  }>(null)
  const { data: project, isLoading: isLoadingProject } = useProject(
    int(projectId),
    {
      revalidateOnFocus: true,
    }
  )
  const { profile, isLoading: isLoadingProfile } = useProfile({
    revalidateOnFocus: true,
  })

  useEffect(() => {
    if (profile && project) {
      if (profile.id !== project.created_by_user?.id) {
        navigate(path.join('/projects', String(projectId), '/environments'))
      }
    }
  }, [
    navigate,
    profile,
    project,
    projectId,
  ])

  const {
    data: team,
    isLoading,
    update,
    isUpdating,
    isValidating,
    mutate,
  } = useTeam(int(teamId), {
    revalidateOnFocus: false,
  })
  const [
    persistedProjectOnboarding,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')
  const { setValue, setError, register, handleSubmit, formState } =
    useForm<FormData>()

  const projectOnBoarding = persistedProjectOnboarding.includes('true')
  const backToTeamsList = (): void => {
    navigate(
      path.join('/projects', String(projectId), '/teams', String(teamId))
    )
  }

  interface onSubmitProps {
    name: string
  }
  const onSubmit = async ({ name }: onSubmitProps) => {
    await update(
      {
        teamId: int(teamId) as number,
        name,
      },
      () => {
        triggerNotification({
          resourceType: 'team',
          operation: 'edit',
        })
        mutate()
        backToTeamsList()
      },
      (error: any) => {
        const parsedError = parseApiError(error as Error)
        setFormError(parsedError.formError)
        setError(...parsedError.fieldError)
      }
    )
  }

  useEffect(() => {
    setValue('name', team?.name)
  }, [
    setValue,
    team,
  ])

  return (
    <Container>
      {formError && (
        <Alert
          type="error"
          alertDescription={formError.apiMessage}
        />
      )}

      {isLoadingProfile || isLoadingProject ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Text
            title="Edit team to project"
            subTitle={`
            Get all your project members to work in an organized way as a team.
          `}
          />
          <Label value="Name" />
          <Input
            type="text"
            name="name"
            error={formState.errors?.name}
            inputref={register({
              required: true,
            })}
          />
          <GridButtons>
            <CancelButton>
              {!projectOnBoarding && (
                <Button
                  type="button"
                  buttonType="outlinedSecondary"
                  onClick={backToTeamsList}
                  disabled={isLoading}
                >
                  CANCEL
                </Button>
              )}
            </CancelButton>
            <ConfirmButton>
              <Button
                type="submit"
                disabled={isUpdating || isValidating}
                loading={isUpdating}
              >
                CONFIRM
              </Button>
            </ConfirmButton>
          </GridButtons>
        </form>
      )}
    </Container>
  )
}

export { EditTeam }
