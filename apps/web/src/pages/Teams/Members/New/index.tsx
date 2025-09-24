import React, { useState, useEffect } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { Alert, Label } from '@devopness/ui-react'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { GridButtons, CancelButton, ConfirmButton } from './styled'
import { Text, Input, Container, Button } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import { useTeam } from 'src/services/hooks/team'
import int from 'src/utils/int'

type NewMemberPageParams = Pick<RouteParams, 'teamId' | 'projectId'>

function NewMember() {
  const { teamId, projectId } = useParams<NewMemberPageParams>()
  const { register, handleSubmit, formState, setError } =
    useForm<SdkModels.InvitationTeamCreate>()
  const { notifySuccess } = useNotifications()
  const navigate = useNavigate()
  const { invitation, isSendingInvitation, mutate } = useTeam(Number(teamId))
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
        navigate(path.join('/projects', String(projectId), '/environments'))
      }
    }
  }, [
    navigate,
    profile,
    project,
    projectId,
  ])

  const backToInvitationsList = () => navigate(`../invitations`)

  const submitForm: SubmitHandler<SdkModels.InvitationTeamCreate> = async (
    newInvitation
  ) => {
    await invitation(
      Number(teamId),
      newInvitation,
      ({ data }) => {
        notifySuccess(
          `Invitation sent to ${newInvitation.email} to confirm membership. ${
            !data.user.active
              ? 'Unverified accounts will accept only the most recent invite!'
              : ''
          }`
        )
        mutate()
        backToInvitationsList()
      },
      (error) => {
        if (error?.errors) {
          const parsedError = parseApiError(error as Error)
          setFormError(parsedError.formError.apiMessage)
          const [
            field,
            options,
          ] = parsedError.fieldError
          if (field === 'email') {
            setError('email', options)
          }
        } else if (error.message) {
          setFormError(String(error.message))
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
        <form onSubmit={handleSubmit(submitForm)}>
          <Text
            title="Invite member to team"
            subTitle="Inform the future member mail. Even if this user has an account or is new on Devopness he will need to follow the instructions in the invitation sent by mail."
          />
          <Label value="Email" />
          <Input
            name="email"
            type="email"
            placeholder={'example@mail.com'}
            error={formState.errors?.email}
            inputref={register({
              required: true,
            })}
          />
          <GridButtons>
            <CancelButton>
              <Button
                type="button"
                buttonType="outlinedSecondary"
                onClick={backToInvitationsList}
                disabled={isSendingInvitation}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button
                type="submit"
                disabled={isSendingInvitation}
                loading={isSendingInvitation}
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

export { NewMember }
