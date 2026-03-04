import { useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers, Text } from 'src/components/Forms'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useEnvironment } from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import { useTeam } from 'src/services/hooks/team'
import {
  useEnvironmentTeamMemberships,
  useProjectTeamMemberships,
} from 'src/services/hooks/teams'

import { ConfirmationStep } from './ConfirmationStep'

type UnlinkFormData = {
  teamName: string
}

interface UnlinkTeamFromResourceProps {
  resourceLevel: 'PROJECT' | 'ENVIRONMENT'
  teamId: number
  projectId: number
  environmentId?: number
}

export function UnlinkTeamFromResource(props: UnlinkTeamFromResourceProps) {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const { data: team, isLoading: isTeamLoading } = useTeam(props.teamId)

  const { data: project, isLoading: isProjectLoading } = useProject(
    props.resourceLevel === 'PROJECT' ? props.projectId : undefined
  )

  const { data: environment, isLoading: isEnvironmentLoading } = useEnvironment(
    props.resourceLevel === 'ENVIRONMENT' ? props.environmentId : undefined
  )

  const projectMemberships = useProjectTeamMemberships({
    projectId: props.resourceLevel === 'PROJECT' ? props.projectId : undefined,
  })

  const environmentMemberships = useEnvironmentTeamMemberships({
    environmentId:
      props.resourceLevel === 'ENVIRONMENT' ? props.environmentId : undefined,
  })

  const form = useForm<UnlinkFormData>({ mode: 'onBlur' })

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const navigateToSuccess = () => {
    if (props.resourceLevel === 'PROJECT') {
      navigate({
        to: '/projects/$projectId',
        params: { projectId: props.projectId },
        hash: 'teams',
      })
      return
    }

    navigate({
      to: '/projects/$projectId/environments/$environmentId',
      params: {
        projectId: props.projectId,
        environmentId: props.environmentId!,
      },
      hash: 'teams',
    })
  }

  const onSubmit = () => {
    const callbackSuccess = () => {
      triggerNotification({
        operation: 'unlink',
        resourceType: props.resourceLevel.toLowerCase(),
      })
      navigateToSuccess()
    }

    const callbackError = (err: SdkExceptions.ApiError<unknown>) => {
      setFormError(err.response?.data ?? null)
    }

    if (props.resourceLevel === 'PROJECT') {
      projectMemberships.unlink(
        { projectId: props.projectId, teamId: props.teamId },
        callbackSuccess,
        callbackError
      )
      return
    }

    environmentMemberships.unlink(
      { environmentId: props.environmentId!, teamId: props.teamId },
      callbackSuccess,
      callbackError
    )
  }

  const isMutating =
    projectMemberships.isMutating || environmentMemberships.isMutating

  const resourceType = props.resourceLevel.toLowerCase()
  const resourceName =
    props.resourceLevel === 'PROJECT' ? project?.name : environment?.name
  const teamName = team?.name

  const subtitle = `By unlinking team "${teamName}" from this ${resourceType}, all team members will lose access to "${resourceName}" and its resources.`

  const isLoading =
    isTeamLoading ||
    (props.resourceLevel === 'PROJECT' && isProjectLoading) ||
    (props.resourceLevel === 'ENVIRONMENT' && isEnvironmentLoading)

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider<UnlinkFormData> {...form}>
        <Steppers<UnlinkFormData>
          useFormMethods={form}
          steppersData={[
            {
              label: `Unlink ${resourceType}`,
              component: (
                <ConfirmationStep
                  teamName={teamName ?? ''}
                  resourceType={resourceType}
                  resourceName={resourceName ?? ''}
                  isUnlinkFromTeam={false}
                />
              ),
              validateFields: [
                'teamName',
              ],
            },
          ]}
          onSubmit={onSubmit}
          onCancel={navigateToSuccess}
          submitting={isMutating}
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
