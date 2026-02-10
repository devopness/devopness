import { EmptyPage } from 'src/components/ResourcesSummary/emptyPage'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'

type EmptyEnvironmentsPageProps = {
  url: string
}

function EmptyEnvironmentsPage({ url }: EmptyEnvironmentsPageProps) {
  const resourceType = 'environments'
  const singularResourceType = formatResourceTypePluralToSingular(resourceType)
  const plural = resourceTypePluralToHumanReadablePlural[resourceType]

  return (
    <EmptyPage
      icon={resourceTypeToIcon[singularResourceType]}
      title={`Link your first ${formatTextToSingular(plural).toLowerCase()} on Devopness`}
      subtitle={`Link ${plural.toLowerCase()} to a team so its members
                  can access and collaborate within them. The permissions of
                  each member are defined by the role assigned to their team`}
      description={`To link ${plural.toLowerCase()} to your team, click \`LINK ENVIRONMENT\`.`}
      buttonProps={{
        label: `link ${singularResourceType}`,
        url,
      }}
    />
  )
}

export { EmptyEnvironmentsPage }
