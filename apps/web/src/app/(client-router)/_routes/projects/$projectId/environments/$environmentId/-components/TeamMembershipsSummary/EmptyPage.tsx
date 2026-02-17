import { EmptyPage } from 'src/components/ResourcesSummary/emptyPage'
import type { DevopnessResourceTypePlural } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'

type EmptyTeamMembershipsPageProps = {
  url: string
  resourceType: DevopnessResourceTypePlural
}

function EmptyTeamMembershipsPage({
  url,
  resourceType,
}: EmptyTeamMembershipsPageProps) {
  const singularResourceType = formatResourceTypePluralToSingular(resourceType)
  const plural = resourceTypePluralToHumanReadablePlural[resourceType]

  return (
    <EmptyPage
      icon={resourceTypeToIcon[singularResourceType]}
      title={`No teams linked to this environment yet`}
      subtitle={`Link ${plural.toLowerCase()} to this environment so members of those ${plural.toLowerCase()} can access this environment.
                The specific permissions of a ${singularResourceType} member will be defined by the role granted to each team.
              `}
      description={`To link ${plural.toLowerCase()} to your environment, click \`LINK ${formatTextToSingular(plural).toUpperCase()}\`.`}
      buttonProps={{
        icon: 'link',
        label: `Link ${formatTextToSingular(plural)}`,
        url,
      }}
    />
  )
}

export { EmptyTeamMembershipsPage }
