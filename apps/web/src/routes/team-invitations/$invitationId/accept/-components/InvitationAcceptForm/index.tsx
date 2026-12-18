import { useMemo, useState } from 'react'
import { Container } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { MultiStepForm, type StepperDataProps } from '@devopness/ui-react'
import { StatusBanner } from 'src/components/Banners/StatusBanner/StatusBanner'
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
      acceptInvitation(
        invitationId,
        token,
        onSuccess,
        (err) => {
          setError(err.message)
        },
        // An old invitation answers 404; show the invitation state, not the global banner.
        { handle404Locally: true }
      )
    } else {
      acceptAuthenticated(
        invitationId,
        onSuccess,
        (err) => {
          setError(err.message)
        },
        { handle404Locally: true }
      )
    }
  }

  // The API error codes for expired vs already-used invitations are not
  // distinguished, so any accept failure shows the same generic state.
  if (error) {
    return (
      <StatusBanner
        tone="error"
        icon="info"
        title="This invitation is no longer valid"
        description="It may have expired or already been used. Ask the team owner to send you a new invitation."
        detail={error}
        primaryAction={{ label: 'Go home', href: DEVOPNESS_WEB_APP_HOMEPAGE }}
      />
    )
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
