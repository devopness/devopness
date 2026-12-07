import { useState } from 'react'
import { SdkModels, type SdkExceptions } from '@devopness/sdk-js'
import {
  Container,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { useNotifications } from 'src/hooks/notification'
import { useTeam } from 'src/services/hooks/team'

import DetailsStep from './DetailsStep'

interface TeamInvitationFormData {
  type: SdkModels.TeamInvitationType
  email: string
}

interface TeamInvitationFormProps {
  urlSlug: string
  teamId: number
}

function TeamInvitationForm({ urlSlug, teamId }: TeamInvitationFormProps) {
  const navigate = useNavigate()

  const { notifySuccess } = useNotifications()

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<TeamInvitationFormData>({
    mode: 'onChange',
    defaultValues: {
      type: SdkModels.TeamInvitationType.Private,
      email: '',
    },
  })

  const { invitation, isSendingInvitation, mutate } = useTeam(teamId)

  const navigateToInvitations = () => {
    navigate({
      to: '/@{$urlSlug}/teams/$teamId',
      params: { urlSlug, teamId },
      hash: 'invitations',
    })
  }

  const onSubmit = (props: TeamInvitationFormData) => {
    let invitationCreate: SdkModels.InvitationTeamCreate = {
      type: props.type,
    }

    if (props.type === SdkModels.TeamInvitationType.Private) {
      invitationCreate['email'] = props.email
    }

    const onSuccess: Parameters<typeof invitation>[2] = ({ data }) => {
      let notificationMessage =
        'Public invite created — copy the link from the invitations list.'

      if (props.type === SdkModels.TeamInvitationType.Private) {
        notificationMessage = `Invitation sent to ${props.email} to confirm membership.`

        if (!data.created_by_user?.active) {
          notificationMessage +=
            ' Unverified accounts will accept only the most recent invite!'
        }
      }

      mutate()
      notifySuccess(notificationMessage)
      navigateToInvitations()
    }

    const onError: Parameters<typeof invitation>[3] = (error) => {
      setFormError(error)
    }

    invitation(teamId, invitationCreate, onSuccess, onError)
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Invitation',
      component: <DetailsStep />,
      validateFields: ['type'],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm<TeamInvitationFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={navigateToInvitations}
          submitting={isSendingInvitation}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { TeamInvitationForm }
export type { TeamInvitationFormData }
