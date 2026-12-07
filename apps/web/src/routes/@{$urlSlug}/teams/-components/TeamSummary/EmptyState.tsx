import {
  EmptyPage,
  resourceTypePluralToDescription,
} from 'src/components/ResourcesSummary/emptyPage'
import { resourceTypeToIcon } from 'src/constants/resourceTypes'

type EmptyStateProps = {
  url: string
  disabled?: boolean
}

function EmptyState({ url, disabled }: EmptyStateProps) {
  return (
    <EmptyPage
      icon={resourceTypeToIcon['team']}
      title={`Create your first Team on Devopness`}
      subtitle={`Add teams to ${resourceTypePluralToDescription['teams']}`}
      description={`To create your first team, click \`ADD TEAM\`.`}
      buttonProps={{
        label: `add team`,
        url,
        disabled,
        disabledTooltip: `You don't have permission to create teams.`,
      }}
    />
  )
}

export { EmptyState }
