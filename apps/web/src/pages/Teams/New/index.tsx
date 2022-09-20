import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import queryString from 'query-string'

import { CancelButton, ConfirmButton, GridButtons } from './styled'
import {
  Alert,
  Button,
  Container,
  Input,
  Label,
  Text,
} from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useTeams from 'src/services/hooks/teams'

interface NewTeamFormProps {
  projectId: string
}

const NewTeamForm = ({ projectId }: NewTeamFormProps) => {
  const { register, formState, handleSubmit, setError } = useForm()
  const { notifySuccess } = useNotifications()
  const { navigate, location } = useLocation()
  const searchParams = queryString.parse(location.search)

  const { create, mutate, isCreating } = useTeams()
  const [formError, setFormError] = useState<string | null>(null)
  const { project, loading: isLoadingProject } = useProject(
    projectId.toString(),
    {
      revalidateOnFocus: true,
    }
  )
  const { profile, isLoading: isLoadingProfile } = useProfile({
    revalidateOnFocus: true,
  })

  useEffect(() => {
    if (profile && project) {
      if (profile.id !== project.data.created_by_user?.id) {
        navigate(`/projects/${projectId}/environments/`)
      }
    }
  }, [navigate, profile, project, projectId])

  const backToTeamsList = () => navigate(`../`)

  const submitForm = async ({ name }: Record<string, any>) => {
    const newTeam: SdkModels.TeamCreate = {
      name,
    }

    try {
      await create(Number(projectId), newTeam, () => {
        notifySuccess('Team added')
        searchParams.returnPage ? window.history.back() : backToTeamsList()
      })
    } catch (error: any) {
      if (error?.errors) {
        const parsedError = parseApiError(error)
        setFormError(parsedError.formError.apiMessage)
        setError(...parsedError.fieldError)
      } else {
        setFormError(String(error))
      }
    }
  }

  return (
    <Container>
      {formError && <Alert type="error" alertDescription={formError} />}

      {isLoadingProfile || isLoadingProject ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <form onSubmit={handleSubmit(submitForm)}>
          <Text
            title="Add team to project"
            subTitle="Get all your project members to work in an organized way as a team."
          />

          <Label value="Name" />
          <Input
            type="text"
            name="name"
            error={formState.errors?.name}
            inputref={register({ required: true })}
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
              <Button type="submit" loading={isCreating}>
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
