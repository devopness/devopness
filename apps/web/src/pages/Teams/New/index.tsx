import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { Alert, Label } from '@devopness/ui-react'
import { useParams } from '@reach/router'
import queryString from 'query-string'

import { CancelButton, ConfirmButton, GridButtons } from './styled'
import { Button, Container, Input, Text } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import { useTeam } from 'src/services/hooks/team'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

type NewTeamPageParams = Pick<RouteParams, 'projectId'>

function NewTeamForm() {
  const { projectId } = useParams<NewTeamPageParams>()
  const { register, formState, handleSubmit, setError } = useForm()
  const { triggerNotification } = useNotifications()
  const { navigate, location } = useLocation()
  const searchParams = queryString.parse(location.search)
  const { create, isCreating } = useTeam()
  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)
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
        navigate(`/projects/${projectId}/environments/`)
      }
    }
  }, [
    navigate,
    profile,
    project,
    projectId,
  ])

  const backToTeamsList = () => navigate(`../`)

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

        if (searchParams.returnPage) {
          window.history.back()
          return
        }

        navigate(
          joinPaths([
            location.pathname as '/projects/:id/teams/add',
            '../',
            String(data.id) as ':resourceId',
          ])
        )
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
            inputref={register({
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
