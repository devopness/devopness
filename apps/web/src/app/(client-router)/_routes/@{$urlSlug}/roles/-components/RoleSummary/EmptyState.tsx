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
      icon={resourceTypeToIcon['role']}
      title={`Create your first Role on Devopness`}
      subtitle={`Add roles to ${resourceTypePluralToDescription['roles']}`}
      description={`To create your first role, click \`ADD ROLE\`.`}
      buttonProps={{
        label: `add role`,
        url,
      }}
    />
  )
}

export { EmptyState }
