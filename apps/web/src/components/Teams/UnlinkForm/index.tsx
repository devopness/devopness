import { UnlinkResourceFromTeam } from './UnlinkResourceFromTeam'
import { UnlinkTeamFromResource } from './UnlinkTeamFromResource'

type UnlinkContext = 'RESOURCE_TO_TEAM' | 'TEAM_TO_RESOURCE'
type UnlinkResourceLevel = 'PROJECT' | 'ENVIRONMENT'

type UnlinkTeamFormProps = {
  context: UnlinkContext
  resourceLevel: UnlinkResourceLevel
  teamId: number
  projectId?: number
  environmentId?: number
  urlSlug?: string
}

function UnlinkTeamForm({
  context,
  resourceLevel,
  teamId,
  projectId,
  environmentId,
  urlSlug,
}: UnlinkTeamFormProps) {
  if (context === 'RESOURCE_TO_TEAM') {
    return (
      <UnlinkTeamFromResource
        resourceLevel={resourceLevel}
        teamId={teamId}
        projectId={projectId!}
        environmentId={environmentId}
      />
    )
  }

  return (
    <UnlinkResourceFromTeam
      resourceLevel={resourceLevel}
      teamId={teamId}
      projectId={projectId!}
      environmentId={environmentId}
      urlSlug={urlSlug!}
    />
  )
}

export type { UnlinkContext, UnlinkResourceLevel }
export { UnlinkTeamForm, UnlinkResourceFromTeam, UnlinkTeamFromResource }
