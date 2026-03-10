import { RemoveResourceForm } from 'src/components/Resources/Remove/RemoveResourceForm'
import { useEnvironment } from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import { useTeam } from 'src/services/hooks/team'
import {
  useEnvironmentTeamMemberships,
  useProjectTeamMemberships,
} from 'src/services/hooks/teams'

interface UnlinkResourceFromTeamProps {
  resourceLevel: 'PROJECT' | 'ENVIRONMENT'
  teamId: number
  projectId: number
  environmentId?: number
  urlSlug: string
}

export function UnlinkResourceFromTeam(props: UnlinkResourceFromTeamProps) {
  const isProjectResource = props.resourceLevel === 'PROJECT'
  const {
    data: team,
    isLoading: isTeamLoading,
    isError: isTeamError,
    error: teamError,
    isValidating: isTeamValidating,
  } = useTeam(props.teamId)

  const {
    data: project,
    isLoading: isProjectLoading,
    isError: isProjectError,
    error: projectError,
    isValidating: isProjectValidating,
  } = useProject(isProjectResource ? props.projectId : undefined)

  const {
    data: environment,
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

  const resourceType = isProjectResource ? 'project' : 'environment'
  const resourceId = isProjectResource ? props.projectId : props.environmentId!
  const resourceCollection = isProjectResource ? 'projects' : 'environments'
  const resourceName = isProjectResource ? project?.name : environment?.name
  const teamName = team?.name || 'this team'
  const isMutating =
    projectMemberships.isMutating || environmentMemberships.isMutating
  const isLoading =
    isTeamLoading ||
    (isProjectResource ? isProjectLoading : isEnvironmentLoading)
  const isError =
    isTeamError || (isProjectResource ? isProjectError : isEnvironmentError)
  const contextError = isProjectResource ? projectError : environmentError
  const isValidating =
    isTeamValidating ||
    (isProjectResource ? isProjectValidating : isEnvironmentValidating)
  const fallbackRoute = isProjectResource
    ? `/@${props.urlSlug}/teams/${props.teamId}#projects`
    : `/@${props.urlSlug}/teams/${props.teamId}#environments`
  const customDangerMessage = `By unlinking the ${resourceType} "${resourceName ?? resourceType}" from team "${teamName}", all team members will lose access to this ${resourceType} and its resources.`

  const unlinkResourceFromTeamContext = {
    data: {
      name: resourceName,
      id: resourceId,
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

  return (
    <RemoveResourceForm
      collection={resourceCollection}
      collectionId={resourceId}
      notificationOperation="unlink"
      resourceContext={unlinkResourceFromTeamContext}
      confirmationStepConfig={{
        confirmationActionVerb: 'unlink',
        confirmationActionNoun: 'unlinking',
        confirmationFieldName: 'resourceName',
        resourceLabel: resourceName || resourceType,
        customDangerMessage,
      }}
      fallbackRedirect={fallbackRoute}
      cancelRedirect={fallbackRoute}
    />
  )
}
