import { LinkResourceToTeam } from './LinkResourceToTeam'
import { LinkTeamToResource } from './LinkTeamToResource'
import type { LinkFormContext, LinkFormResourceLevel } from './types'

interface LinkTeamFormProps {
  context: LinkFormContext
  resourceLevel: LinkFormResourceLevel
  urlSlug?: string
  projectId?: number
  environmentId?: number
  teamId?: number
}

/**
 * LinkTeamForm - Unified component for linking teams to resources or vice versa.
 *
 * @example
 * // Link team TO a project (from project page)
 * <LinkTeamForm
 *   context="RESOURCE_TO_TEAM"
 *   resourceLevel="PROJECT"
 *   projectId={123}
 * />
 *
 * @example
 * // Link project TO a team (from team page)
 * <LinkTeamForm
 *   context="TEAM_TO_RESOURCE"
 *   resourceLevel="PROJECT"
 *   teamId={456}
 *   urlSlug="my-org"
 * />
 */
export function LinkTeamForm(props: LinkTeamFormProps) {
  if (props.context === 'RESOURCE_TO_TEAM') {
    return (
      <LinkResourceToTeam
        resourceLevel={props.resourceLevel}
        projectId={props.projectId!}
        environmentId={props.environmentId}
        urlSlug={props.urlSlug}
      />
    )
  }

  return (
    <LinkTeamToResource
      resourceLevel={props.resourceLevel}
      teamId={props.teamId!}
      urlSlug={props.urlSlug!}
    />
  )
}

export type { LinkFormContext, LinkFormResourceLevel, LinkTeamFormProps }
export { LinkResourceToTeam, LinkTeamToResource }
