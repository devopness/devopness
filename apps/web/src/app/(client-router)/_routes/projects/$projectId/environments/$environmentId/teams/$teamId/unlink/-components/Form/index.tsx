// TODO: This component is no longer used, and to be removed in a follow-up PR
import { useState } from 'react'
import { FormText as Text, Container } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Steppers } from 'src/components/Forms'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useTeam } from 'src/services/hooks/team'

type UnlinkTeamMembershipFormData = Record<string, never>

function EnvironmentTeamUnlinkForm() {
  const navigate = useNavigate()
  const { environmentId, teamId, projectId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/teams/$teamId/unlink/',
  })
  const { triggerNotification } = useNotifications()
  const { data: team, isUnlinking } = useTeam(teamId)
  const useFormMethods = useForm<UnlinkTeamMembershipFormData>({
    mode: 'onBlur',
  })

  const [formError, setFormError] = useState<any>(null)

  const unlinkTeam = (...args: any) => {}

  const onSubmit = () => {
    const unlinkTeamData = {
      environmentId: environmentId,
      resourceId: teamId,
    }

    const onSuccess: Parameters<typeof unlinkTeam>[1] = () => {
      triggerNotification({
        operation: 'unlink',
        resourceType: 'team',
      })
      navigate({
        to: '/projects/$projectId/environments/$environmentId',
        params: { projectId, environmentId },
        hash: 'teams',
      })
    }

    const onError: Parameters<typeof unlinkTeam>[2] = (err: any) => {
      setFormError(err)
    }

    unlinkTeam(unlinkTeamData, onSuccess, onError)
  }

  const onCancel = () =>
    navigate({
      to: '/projects/$projectId/environments/$environmentId',
      params: { projectId, environmentId },
      hash: 'teams',
    })

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<UnlinkTeamMembershipFormData> {...useFormMethods}>
        <Steppers<UnlinkTeamMembershipFormData>
          useFormMethods={useFormMethods}
          steppersData={[
            {
              label: 'Unlink Team',
              component: (
                <Text
                  title={`Unlink Team: ${team?.name}`}
                  subTitle={`By removing this link, the team will no longer have access to this environment or its resources.`}
                />
              ),
              validateFields: [],
            },
          ]}
          onSubmit={onSubmit}
          submitting={isUnlinking}
          onCancel={onCancel}
          error={formError}
          confirmButton={{
            backgroundColor: getColor('red.450'),
            borderColor: getColor('white'),
            value: 'Unlink',
          }}
        />
      </FormProvider>
    </Container>
  )
}

export { EnvironmentTeamUnlinkForm }
