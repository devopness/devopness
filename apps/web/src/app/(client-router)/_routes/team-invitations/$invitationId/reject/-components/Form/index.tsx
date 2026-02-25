import { useMemo, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useTeamInvitation } from 'src/services/hooks/userTeamInvitations/userTeamInvitation'

import { ConfirmationStep } from './ConfirmationStep'

type RejectInviteFormData = {
  teamName: string
}

interface InvitationRejectFormProps {
  invitationId: string
}

function InvitationRejectForm({ invitationId }: InvitationRejectFormProps) {
  const navigate = useNavigate()
  const searchParams = useMemo(
    () => new URLSearchParams(window.location.search),
    []
  )

  const teamName = searchParams.get('team') ?? ''
  const projectName = searchParams.get('project') ?? ''

  const useFormMethods = useForm<RejectInviteFormData>({
    defaultValues: { teamName: '' },
    mode: 'onSubmit',
  })
  const { triggerNotification } = useNotifications()
  const { reject, isMutating } = useTeamInvitation()
  const [
    error,
    setError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const onSubmit = () => {
    reject(
      invitationId,
      () => {
        triggerNotification({
          resourceType: 'user-team-invitation',
          operation: 'reject',
        })

        navigate({ to: '/profile/teams/invitations' })
      },
      (err) => {
        setError(err)
      }
    )
  }

  const steppers: StepperDataProps<RejectInviteFormData>[] = [
    {
      label: 'Confirmation',
      component: (
        <ConfirmationStep
          teamName={teamName}
          projectName={projectName}
        />
      ),
      validateFields: [
        'teamName',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<RejectInviteFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() => navigate({ to: '/profile/teams/invitations' })}
          submitting={isMutating}
          error={error}
        />
      </FormProvider>
    </Container>
  )
}

export { InvitationRejectForm }
