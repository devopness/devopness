import { useMemo, useState } from 'react'
import { Alert, Container } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { MultiStepForm, type StepperDataProps } from '@devopness/ui-react'
import { useNotifications } from 'src/hooks/notification'
import { useTeam } from 'src/services/hooks/team'
import { useTeamInvitation } from 'src/services/hooks/userTeamInvitations/userTeamInvitation'

import { RedirectStep } from './RedirectStep'

type AcceptInviteFormData = {}

interface InvitationAcceptFormProps {
  invitationId: string
}

const DEVOPNESS_WEB_APP_HOMEPAGE = import.meta.env
  .VITE_DEVOPNESS_WEB_APP_HOMEPAGE

function InvitationAcceptForm({ invitationId }: InvitationAcceptFormProps) {
  const navigate = useNavigate()
  const searchParams = useMemo(
    () => new URLSearchParams(window.location.search),
    []
  )

  const token = searchParams.get('token')
  const projectName = searchParams.get('project')
  const teamName = searchParams.get('team')

  const isPublicAccept = !!token

  const useFormMethods = useForm<AcceptInviteFormData>({
    mode: 'onBlur',
  })

  const { triggerNotification } = useNotifications()

  const [error, setError] = useState('')

  const { acceptInvitation, isSendingInvitation } = useTeam()
  const { accept: acceptAuthenticated, isMutating: isAcceptingAuthenticated } =
    useTeamInvitation()

  const onSubmit = () => {
    const onSuccess = () => {
      triggerNotification({
        resourceType: isPublicAccept ? 'invitation' : 'user-team-invitation',
        operation: 'accept',
      })

      navigate({ to: DEVOPNESS_WEB_APP_HOMEPAGE })
    }

    if (isPublicAccept) {
      acceptInvitation(invitationId, token, onSuccess, (err) => {
        setError(err.message)
      })
    } else {
      acceptAuthenticated(invitationId, onSuccess, (err) => {
        setError(err.message)
      })
    }
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Accept',
      component: (
        <RedirectStep
          projectName={projectName ?? ''}
          teamName={teamName ?? ''}
        />
      ),
      validateFields: [],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      {error && (
        <Alert
          type="error"
          alertDescription={error}
        />
      )}
      <FormProvider {...useFormMethods}>
        <MultiStepForm<AcceptInviteFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() =>
            navigate({
              to: isPublicAccept
                ? DEVOPNESS_WEB_APP_HOMEPAGE
                : '/profile/teams/invitations',
            })
          }
          submitting={isSendingInvitation || isAcceptingAuthenticated}
          error={null}
        />
      </FormProvider>
    </Container>
  )
}

export { InvitationAcceptForm }
