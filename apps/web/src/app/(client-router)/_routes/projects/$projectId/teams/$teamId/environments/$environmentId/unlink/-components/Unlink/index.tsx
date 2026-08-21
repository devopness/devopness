// TODO: This component is no longer used, and to be removed in a follow-up PR
import { useState } from 'react'
import { FormText as Text, Container } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Steppers } from 'src/components/Forms'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useEnvironment } from 'src/services/hooks/environment'
import { useTeam } from 'src/services/hooks/team'

type UnlinkTeamFromEnvironmentFormData = Record<string, never>

function UnlinkTeamFromEnvironment() {
  const environmentUnlinkPath =
    '/projects/$projectId/teams/$teamId/environments/$environmentId/unlink/' as any
  const navigate = useNavigate()
  const { projectId, environmentId, teamId } = useParams({
    from: environmentUnlinkPath,
  })
  const { triggerNotification } = useNotifications()
  const { data: environment } = useEnvironment(environmentId)
  const { isUnlinking } = useTeam(teamId)
  const useFormMethods = useForm<UnlinkTeamFromEnvironmentFormData>({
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
        resourceType: 'environment',
      })
      navigate({
        to: `/projects/${projectId}/teams/${teamId}/`,
        hash: 'environments',
      })
    }

    const onError: Parameters<typeof unlinkTeam>[2] = (err: any) => {
      setFormError(err)
    }

    unlinkTeam(unlinkTeamData, onSuccess, onError)
  }

  const onCancel = () =>
    navigate({
      to: `/projects/${projectId}/teams/${teamId}/`,
      hash: 'environments',
    })

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<UnlinkTeamFromEnvironmentFormData> {...useFormMethods}>
        <Steppers<UnlinkTeamFromEnvironmentFormData>
          useFormMethods={useFormMethods}
          steppersData={[
            {
              label: 'Unlink Environment',
              component: (
                <Text
                  title={`Unlink Environment: ${environment?.name}`}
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

export { UnlinkTeamFromEnvironment }
