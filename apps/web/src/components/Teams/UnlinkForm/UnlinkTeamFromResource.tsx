import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useEnvironment } from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import { useTeam } from 'src/services/hooks/team'
import {
  useEnvironmentTeamMemberships,
  useProjectTeamMemberships,
} from 'src/services/hooks/teams'

interface UnlinkTeamFromResourceProps {
  resourceLevel: 'PROJECT' | 'ENVIRONMENT'
  teamId: number
  projectId: number
  environmentId?: number
}

export function UnlinkTeamFromResource(props: UnlinkTeamFromResourceProps) {
  const isProjectResource = props.resourceLevel === 'PROJECT'
  const {
    data: team,
    isLoading: isTeamLoading,
    isError: isTeamError,
    error: teamError,
    isValidating: isTeamValidating,
  } = useTeam(props.teamId)

  const {
    isLoading: isProjectLoading,
    isError: isProjectError,
    error: projectError,
    isValidating: isProjectValidating,
  } = useProject(isProjectResource ? props.projectId : undefined)

  const {
    isLoading: isEnvironmentLoading,
    isError: isEnvironmentError,
    error: environmentError,
    isValidating: isEnvironmentValidating,
  } = useEnvironment(isProjectResource ? undefined : props.environmentId)

  const projectMemberships = useProjectTeamMemberships({
    projectId: isProjectResource ? props.projectId : undefined,
  })

  const environmentMemberships = useEnvironmentTeamMemberships({
    environmentId: isProjectResource ? undefined : props.environmentId,
  })
  const isMutating =
    projectMemberships.isMutating || environmentMemberships.isMutating

  const resourceType = isProjectResource ? 'project' : 'environment'
  const teamName = team?.name || 'this team'
  const resourceLabel = teamName
  const isValidating =
    isTeamValidating ||
    (isProjectResource ? isProjectValidating : isEnvironmentValidating)
  const isLoading =
    isTeamLoading ||
    (isProjectResource && isProjectLoading) ||
    (!isProjectResource && isEnvironmentLoading)
  const isError =
    isTeamError || (isProjectResource ? isProjectError : isEnvironmentError)
  const contextError = isProjectResource ? projectError : environmentError
  const fallbackRoute = isProjectResource
    ? `/projects/${props.projectId}#teams`
    : `/projects/${props.projectId}/environments/${props.environmentId}#teams`

  const unlinkTeamFromResourceContext = {
    data: {
      name: resourceLabel,
      id: props.teamId,
    },
    error: teamError ?? contextError,
    isError,
    isLoading,
    isSubmitting: isMutating,
    isValidating,
    remove: (
      _payload: { teamInvitationId?: string | number },
      onSuccess: (response: unknown) => void,
      onError?: (response: unknown) => void
    ) => {
      if (isProjectResource) {
        return projectMemberships.unlink(
          { projectId: props.projectId, teamId: props.teamId },
          onSuccess,
          onError
        )
      }

      return environmentMemberships.unlink(
        { environmentId: props.environmentId!, teamId: props.teamId },
        onSuccess,
        onError
      )
    },
  }

  const customDangerMessage = `By unlinking team "${teamName}" from this ${resourceType}, all team members will lose access to this ${resourceType} and its resources.`

  return (
    <RemoveResourceForm
      collection="teams"
      collectionId={props.teamId}
      notificationResourceType="team"
      notificationOperation="unlink"
      resourceContext={unlinkTeamFromResourceContext}
      confirmationStepConfig={{
        confirmationActionVerb: 'unlink',
        confirmationActionNoun: 'unlinking',
        confirmationFieldName: 'teamName',
        resourceLabel: resourceLabel || 'team',
        customDangerMessage,
      }}
      fallbackRedirect={fallbackRoute}
      cancelRedirect={fallbackRoute}
    />
  )
}
