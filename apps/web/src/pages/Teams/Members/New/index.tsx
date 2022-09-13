import React, { useState } from 'react'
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
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import useTeam from 'src/services/hooks/team'

interface NewMemberProps {
  teamId: string
}

const NewMember = ({ teamId }: NewMemberProps) => {
  const { register, handleSubmit, formState, setError } = useForm()
  const { notifySuccess } = useNotifications()
  const { navigate } = useLocation()
  const { invitation, isSendInvitation, mutate } = useTeam(Number(teamId))
  const [formError, setFormError] = useState<string | null>(null)

  const backToMembersList = () => navigate(`../members`)

  const submitForm = async ({ email }: Record<string, any>) => {
    const newInvitation: SdkModels.InvitationCreate = {
      email,
    }

    try {
      await invitation(Number(teamId), newInvitation, () => {
        notifySuccess(`Invitation sent to ${email} to confirm membership`)
        mutate()
        backToMembersList()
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
              disabled={isSendInvitation}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={isSendInvitation}
              loading={isSendInvitation}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default NewMember
