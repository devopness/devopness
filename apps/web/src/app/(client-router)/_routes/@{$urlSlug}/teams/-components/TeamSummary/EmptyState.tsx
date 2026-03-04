import {
  EmptyPage,
  resourceTypePluralToDescription,
} from 'src/components/ResourcesSummary/emptyPage'
import { resourceTypeToIcon } from 'src/constants/resourceTypes'

type EmptyStateProps = {
  url: string
}

function EmptyState({ url }: EmptyStateProps) {
  return (
    <EmptyPage
      icon={resourceTypeToIcon['team']}
      title={`Create your first Team on Devopness`}
      subtitle={`Add teams to ${resourceTypePluralToDescription['teams']}`}
      description={`To create your first team, click \`ADD TEAM\`.`}
      buttonProps={{
        label: `add team`,
        url,
      }}
    />
  )
}

export { EmptyState }
