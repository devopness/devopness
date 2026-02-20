import { useEffect, useState } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Alert, Input, Label } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import queryString from 'query-string'
import { useForm } from 'react-hook-form'
import { Button, Container, Text } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import { useTeam } from 'src/services/hooks/team'
import int from 'src/utils/int'

import { CancelButton, ConfirmButton, GridButtons } from './styled'

interface NewTeamFormProps {
  projectId: string
}

function NewTeamForm({ projectId }: NewTeamFormProps) {
  const navigate = useNavigate()
  const { register, formState, handleSubmit, setError } = useForm()
  const { triggerNotification } = useNotifications()
  const searchParams = queryString.parse(window.location.search)
  const { create, isCreating } = useTeam()
  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)

  const projectIdInt = int(projectId)

  const { data: project, isLoading: isLoadingProject } = useProject(
    projectIdInt,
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
        navigate({
          to: '/projects/$projectId/environments',
          params: { projectId },
        })
      }
    }
  }, [
    navigate,
    profile,
    project,
    projectId,
  ])

  const backToTeamsList = () =>
    navigate({
      to: '/projects/$projectId/teams',
      params: { projectId },
    })

  const onSubmit = async ({ name }: Record<string, any>) => {
    const newTeam: SdkModels.TeamProjectCreate = {
      name,
    }

    await create(
      {
        projectId: int(projectId) as number,
        team: newTeam,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'team',
          operation: 'add',
        })

        if (searchParams.returnTo) {
          navigate({ to: searchParams.returnTo as string })
          return
        }

        navigate({
          to: '/projects/$projectId/teams/$teamId',
          params: { projectId, teamId: String(data.id) },
        })
      },
      (error: any) => {
        if (error?.errors) {
          const parsedError = parseApiError(error)
          setFormError(parsedError.formError.apiMessage)
          setError(...parsedError.fieldError)
        } else {
          setFormError(String(error))
        }
      }
    )
  }

  return (
    <Container>
      {formError && (
        <Alert
          type="error"
          alertDescription={formError}
        />
      )}

      {isLoadingProfile || isLoadingProject ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Text
            title="Add team to project"
            subTitle="Get all your project members to work in an organized way as a team."
          />

          <Label value="Name" />
          <Input
            type="text"
            name="name"
            placeholder="Developers"
            error={formState.errors?.name}
            ref={register({
              required: true,
            })}
          />
          <GridButtons>
            <CancelButton>
              <Button
                type="button"
                buttonType="outlinedSecondary"
                onClick={backToTeamsList}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button
                type="submit"
                loading={isCreating}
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

export default NewTeamForm
