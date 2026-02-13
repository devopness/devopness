import { useState } from 'react'
import { useNavigate, useParams } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Steppers, Text } from 'src/components/Forms'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useEnvironment } from 'src/services/hooks/environment'
import { useTeam } from 'src/services/hooks/team'
import int from 'src/utils/int'

type UnlinkTeamFromEnvironmentFormData = Record<string, never>

function UnlinkTeamFromEnvironment() {
  const environmentUnlinkPath =
    '/projects/$projectId/teams/$teamId/environments/$environmentId/unlink/'
  const navigate = useNavigate()
  const { projectId, environmentId, teamId } = useParams({
    from: environmentUnlinkPath,
  })
  const { triggerNotification } = useNotifications()
  const { data: environment } = useEnvironment(int(environmentId))
  const { unlinkTeam, isUnlinking } = useTeam(int(teamId))
  const useFormMethods = useForm<UnlinkTeamFromEnvironmentFormData>({
    mode: 'onBlur',
  })

  const [
    formError,
    setFormError,
  ] = useState<any>(null)

  const onSubmit = () => {
    const unlinkTeamData = {
      environmentId: int(environmentId) as number,
      resourceId: int(teamId) as number,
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

    const onError: Parameters<typeof unlinkTeam>[2] = (err) => {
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
    <Container noTopMargin>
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
