import {
  EmptyPage,
  resourceTypePluralToDescription,
} from 'src/components/ResourcesSummary/emptyPage'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'

type EmptyTokenStateProps = {
  url: string
  resourceType: ResourceTypePlural
  disabled?: boolean
  disabledTooltip?: string
}

function EmptyTokenState({
  url,
  resourceType,
  disabled,
  disabledTooltip,
}: EmptyTokenStateProps) {
  const singularResourceType = formatResourceTypePluralToSingular(resourceType)
  const plural = resourceTypePluralToHumanReadablePlural[resourceType]

  return (
    <EmptyPage
      icon={resourceTypeToIcon[singularResourceType]}
      title={`Create your first Project ${formatTextToSingular(plural)} on Devopness`}
      subtitle={`Add ${plural} to ${resourceTypePluralToDescription[resourceType]}`}
      description={`To create your first ${formatTextToSingular(plural).toLocaleLowerCase()}, click \`ADD ${formatTextToSingular(plural).toUpperCase()}\`.`}
      buttonProps={{
        label: `add ${formatTextToSingular(plural)}`,
        url,
        disabled,
        disabledTooltip,
      }}
    />
  )
}

export { EmptyTokenState }
