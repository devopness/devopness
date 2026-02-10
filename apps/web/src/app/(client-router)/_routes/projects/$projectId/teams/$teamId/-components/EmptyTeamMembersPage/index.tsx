import {
  EmptyPage,
  resourceTypePluralToDescription,
} from 'src/components/ResourcesSummary/emptyPage'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'

type EmptyTeamMembersPageProps = {
  url: string
}

function EmptyTeamMembersPage({ url }: EmptyTeamMembersPageProps) {
  const resourceType = 'members'
  const singularResourceType = formatResourceTypePluralToSingular(resourceType)
  const plural = resourceTypePluralToHumanReadablePlural[resourceType]

  return (
    <EmptyPage
      icon={resourceTypeToIcon[singularResourceType]}
      title={`Invite your first ${formatTextToSingular(plural).toLowerCase()} on Devopness`}
      subtitle={`Add ${plural.toLowerCase()} to ${resourceTypePluralToDescription[resourceType]}`}
      description={`To invite your first ${formatTextToSingular(plural).toLocaleLowerCase()}, click \`INVITE MEMBER\`.`}
      buttonProps={{
        label: `invite member`,
        url,
      }}
    />
  )
}

export { EmptyTeamMembersPage }
