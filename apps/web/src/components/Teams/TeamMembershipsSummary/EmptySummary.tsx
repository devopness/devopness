import { EmptyPage } from '@components/ResourcesSummary/emptyPage'
import { resourceTypeToIcon } from 'src/constants/resourceTypes'

type EmptySummaryProps = {
  url: string
}

function ProjectMembershipsEmptySummary({ url }: EmptySummaryProps) {
  return (
    <EmptyPage
      icon={resourceTypeToIcon['team']}
      title="No teams linked to this project yet"
      subtitle="Link teams to this project so members of those teams can access this project. The specific permissions of a team member will be defined by the role granted to each team."
      description="To link teams to your project, click `LINK TEAM`."
      buttonProps={{
        icon: 'link',
        label: 'Link Team',
        url,
      }}
    />
  )
}

function EnvironmentMembershipsEmptySummary({ url }: EmptySummaryProps) {
  return (
    <EmptyPage
      icon={resourceTypeToIcon['team']}
      title="No teams linked to this environment yet"
      subtitle="Link teams to this environment so members of those teams can access this environment. The specific permissions of a team member will be defined by the role granted to each team."
      description="To link teams to your environment, click `LINK TEAM`."
      buttonProps={{
        icon: 'link',
        label: 'Link Team',
        url,
      }}
    />
  )
}

export { ProjectMembershipsEmptySummary, EnvironmentMembershipsEmptySummary }
