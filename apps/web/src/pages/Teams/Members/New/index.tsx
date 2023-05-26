import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { GridButtons, CancelButton, ConfirmButton } from './styled'
import {
  Alert,
  Text,
  Label,
  Input,
  Container,
  Button,
} from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useTeam from 'src/services/hooks/team'
import int from 'src/utils/int'

interface NewMemberProps {
  teamId: string
  projectId: string
}

const NewMember = ({ teamId, projectId }: NewMemberProps) => {
  const { register, handleSubmit, formState, setError } = useForm()
  const { notifySuccess } = useNotifications()
  const { navigate } = useLocation()
  const { invitation, isSendingInvitation, mutate } = useTeam(Number(teamId))
  const [formError, setFormError] = useState<string | null>(null)
  const { project, loading: isLoadingProject } = useProject(int(projectId), {
    revalidateOnFocus: true,
  })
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

  const backToMembersList = () => navigate(`../members`)
  const backToInvitationsList = () => navigate(`./invitations`)

  const submitForm = async ({ email }: Record<string, any>) => {
    const newInvitation: SdkModels.InvitationTeamCreate = {
      email,
    }

    try {
      await invitation(Number(teamId), newInvitation, ({ data }) => {
        notifySuccess(
          `Invitation sent to ${email} to confirm membership. ${
            !data.user.active
              ? 'Unverified accounts will accept only the most recent invite!'
              : ''
          }`
        )
        mutate()
        backToInvitationsList()
      })
    } catch (error: any) {
      if (error?.errors) {
        const parsedError = parseApiError(error)
        setFormError(parsedError.formError.apiMessage)
        setError(...parsedError.fieldError)
      } else if (error.message) {
        setFormError(String(error.message))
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
            title="Add member to team"
            subTitle={`Inform the future member mail. Even if this user has an account or is new on Devopness he will need to follow the instructions in the invitation sent by mail.`}
          />
          <Label value="Email" />
          <Input
            name="email"
            type="email"
            placeholder={'example@mail.com'}
            error={formState.errors?.email}
            inputref={register({ required: true })}
          />
          <GridButtons>
            <CancelButton>
              <Button
                type="button"
                buttonType="outlinedSecondary"
                onClick={backToMembersList}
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

export default NewMember
