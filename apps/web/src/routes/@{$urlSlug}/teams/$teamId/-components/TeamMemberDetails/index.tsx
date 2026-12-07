import type { SdkModels } from '@devopness/sdk-js'
import type { DetailsDataProps } from '@devopness/ui-react'
import { ViewDetailsLoading as Loading, ViewDetails } from '@devopness/ui-react'
import { useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { useTeamMember } from 'src/services/hooks/teams/teamMember'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'

interface TeamMemberDetailsProps {
  teamId: number
  memberId: number
}

function TeamMemberDetails({ teamId, memberId }: TeamMemberDetailsProps) {
  const { teamMember, isLoading } = useTeamMember(teamId, memberId)

  const formatDetailsToComponent = (member: SdkModels.Member | undefined) => {
    if (!member) return []

    const detailsToComponent: DetailsDataProps[] = [
      {
        label: 'Member',
        items: [
          {
            label: 'Name',
            value: member.user?.name ?? '-',
          },
          {
            label: 'Email',
            value: member.user?.email ?? '-',
          },
          {
            label: 'Status',
            value: member.user?.active ? 'Active' : 'Inactive',
          },
        ],
      },
      {
        label: 'Team',
        items: [
          {
            label: 'Name',
            value: member.team?.name ?? '-',
          },
          {
            label: 'Joined at',
            value: formatDateTime(member.created_at),
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: formatDateTime(member.updated_at),
          },
        ],
      },
    ]

    return detailsToComponent
  }

  if (isLoading || !teamMember) {
    return <Loading />
  }

  return (
    <ViewDetails
      navigationComponent={NavigationLink}
      data={formatDetailsToComponent(teamMember)}
    />
  )
}

export { TeamMemberDetails }
