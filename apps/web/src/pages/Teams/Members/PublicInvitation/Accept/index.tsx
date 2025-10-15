import { useState, useMemo } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { Alert } from '@devopness/ui-react'
import { useLocation, navigate, useParams } from '@reach/router'

import { RedirectStep } from './RedirectStep'
import { Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { useCustomTeamInvitation } from 'src/services/hooks/teams'
type AcceptInviteFormData = {}

type AcceptTokenParams = Pick<RouteParams, 'invitationId'>

function Accept() {
  const location = useLocation()
  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [
      location,
    ]
  )

  const { invitationId } = useParams<AcceptTokenParams>() as {
    invitationId: string
  }
  const token = searchParams.get('token')
  const projectName = searchParams.get('project')
  const teamName = searchParams.get('team')

  const useFormMethods = useForm<AcceptInviteFormData>({
    mode: 'onBlur',
  })

  const { triggerNotification } = useNotifications()

  const [
    error,
    setError,
  ] = useState('')

  const { accept, isSendingInvitation } = useCustomTeamInvitation({
    teamId: undefined,
  })

  const onSubmit = () => {
    const onSuccess: Parameters<typeof accept>[2] = () => {
      triggerNotification({
        resourceType: 'invitation',
        operation: 'accept',
      })

      navigate('/projects')
    }

    const onError: Parameters<typeof accept>[3] = (err) => {
      setError(err.message)
    }

    accept(invitationId, token as string, onSuccess, onError)
  }

  const steppers: StepperDataProps<AcceptInviteFormData>[] = [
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
    <Container noTopMargin>
      {error && (
        <Alert
          type="error"
          alertDescription={error}
        />
      )}
      <FormProvider {...useFormMethods}>
        <Steppers<AcceptInviteFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() => navigate('/projects')}
          submitting={isSendingInvitation}
          error={null}
        />
      </FormProvider>
    </Container>
  )
}

export { Accept }
