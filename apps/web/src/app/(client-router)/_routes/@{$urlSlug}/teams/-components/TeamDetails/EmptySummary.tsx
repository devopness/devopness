import { EmptyPage } from 'src/components/ResourcesSummary/emptyPage'
import { resourceTypeToIcon } from 'src/constants/resourceTypes'

type EmptySummaryProps = {
  url: string
}

function MembersEmptySummary({ url }: EmptySummaryProps) {
  return (
    <EmptyPage
      icon={resourceTypeToIcon['member']}
      title={`Invite your first team member on Devopness`}
      subtitle={`Add team members to a Team so people can collaborate to all Environments on which the Team has permissions.`}
      description={`To invite your first team member, click \`INVITE MEMBER\`.`}
      buttonProps={{
        label: `Invite Member`,
        url,
      }}
    />
  )
}

function InvitationsEmptySummary({ url }: EmptySummaryProps) {
  return (
    <EmptyPage
      icon={resourceTypeToIcon['invitation']}
      title={`Invite a team member to Devopness`}
      subtitle={`Add team members to a Team so people can collaborate to all Environments on which the Team has permissions.`}
      description={`To invite a team member, click \`INVITE MEMBER\`.`}
      buttonProps={{
        label: `Invite Member`,
        url,
      }}
    />
  )
}

function ProjectsEmptySummary({ url }: EmptySummaryProps) {
  return (
    <EmptyPage
      icon={resourceTypeToIcon['project']}
      title={`Link your first project to this team`}
      subtitle={`Link projects to this team so team members can collaborate with the specified role permissions.`}
      description={`To link your first project, click \`LINK PROJECT\`.`}
      buttonProps={{
        label: `Link Project`,
        url,
      }}
    />
  )
}

function EnvironmentsEmptySummary({ url }: EmptySummaryProps) {
  return (
    <EmptyPage
      icon={resourceTypeToIcon['environment']}
      title={`Link your first environment to this team`}
      subtitle={`Link environments to this team so team members can collaborate with the specified role permissions.`}
      description={`To link your first environment, click \`LINK ENVIRONMENT\`.`}
      buttonProps={{
        label: `Link Environment`,
        url,
      }}
    />
  )
}

export {
  MembersEmptySummary,
  InvitationsEmptySummary,
  ProjectsEmptySummary,
  EnvironmentsEmptySummary,
}
