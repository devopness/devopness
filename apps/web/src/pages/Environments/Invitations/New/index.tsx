import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'

import useLocation from 'src/hooks/useLocation'
import useFormError from 'src/hooks/useFormError'

import { useInvitations } from 'src/redux/invitations'

import {
  Alert,
  Text,
  Label,
  Input,
  Container,
  Button,
} from 'src/components/Forms'

import { GridButtons, CancelButton, ConfirmButton } from './styled'

interface NewInvitationProps {
  environmentId: string
}

interface FormData {
  email: string
}

const handleDisplayAlertError = (errors: any) => {
  if (errors.message) {
    return <Alert type="error" alertDescription={errors.message} />
  }
}

const NewInvitation = ({ environmentId }: NewInvitationProps) => {
  const { navigate } = useLocation()
  const {
    invitation,
    sendEnvironmentInvitation,
    resetEnvironmentInvitationError,
  } = useInvitations()

  const {
    register,
    handleSubmit,
    formState,
    getValues,
    setError,
  } = useForm<FormData>()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(
    invitation.error,
    setError,
    fieldList,
    resetEnvironmentInvitationError
  )

  const onSubmit = (data: FormData): void => {
    sendEnvironmentInvitation(Number(environmentId), data.email)
  }

  const backToInvitations = (): void => {
    navigate('../')
  }

  useEffect(() => {
    if (invitation.success) {
      backToInvitations()
    }
  }, [invitation.success])

  return (
    <Container>
      {formState.errors !== null && handleDisplayAlertError(formState.errors)}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title="Add member to Environment"
          subTitle={`
            To grant access to a Project Environment you need to inform the
            future member mail. Even if this user has a account or are new on
            Devopness they will need to follow the instructions in the invite
            sent by mail.
          `}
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
              onClick={backToInvitations}
              disabled={invitation.loading}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={invitation.loading}
              loading={invitation.loading}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default NewInvitation
