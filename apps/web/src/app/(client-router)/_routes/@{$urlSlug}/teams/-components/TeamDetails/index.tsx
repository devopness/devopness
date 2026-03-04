import { TabTableWrapper } from '@components/Resources/Details/styled'
import type { SdkModels } from '@devopness/sdk-js'
import { Tabs } from '@devopness/ui-react'
import { useParams } from '@tanstack/react-router'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useTeam } from 'src/services/hooks/team'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

import { TeamDetailsEnvironmentsSummary } from './EnvironmentsSummary'
import { TeamDetailsInvitationsSummary } from './InvitationsSummary'
import { TeamDetailsMembersSummary } from './MembersSummary'
import { TeamDetailsProjectsSummary } from './ProjectsSummary'

interface TeamDetailsProps {
  urlSlug: string
  teamId: number
}

function TeamDetails({ urlSlug, teamId }: TeamDetailsProps) {
  const { data: team, isLoading } = useTeam(teamId)

  const formatDetailsToComponent = (team: SdkModels.Team | undefined) => {
    const detailsToComponent: Details[] = [
      {
        label: 'Team',
        items: [
          {
            label: 'Name',
            value: team?.name,
          },
          {
            label: 'Organization',
            value: team?.organization?.name,
          },
        ],
      },
      {
        label: '',
        items: [
          {
            label: 'Created at',
            value: formatDateTime(team?.created_at),
          },
          {
            label: 'Updated at',
            value: formatDateTime(team?.updated_at),
          },
          {
            label: 'Created by',
            value: team?.created_by_user?.name,
          },
        ],
      },
    ]

    return detailsToComponent
  }

  const tabsData = [
    {
      tabId: 'details',
      label: 'Details',
      component: (
        <TabTableWrapper>
          <ViewDetails data={formatDetailsToComponent(team)} />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'members',
      label: 'Members',
      component: (
        <TabTableWrapper>
          <TeamDetailsMembersSummary
            urlSlug={urlSlug}
            teamId={teamId}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'invitations',
      label: 'Invitations',
      component: (
        <TabTableWrapper>
          <TeamDetailsInvitationsSummary
            urlSlug={urlSlug}
            teamId={teamId}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'projects',
      label: 'Projects',
      component: (
        <TabTableWrapper>
          <TeamDetailsProjectsSummary
            urlSlug={urlSlug}
            teamId={teamId}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'environments',
      label: 'Environments',
      component: (
        <TabTableWrapper>
          <TeamDetailsEnvironmentsSummary
            urlSlug={urlSlug}
            teamId={teamId}
          />
        </TabTableWrapper>
      ),
    },
  ]

  const tabAnchor = location.hash.slice(1)
  const tabAnchorIndex = Math.max(
    tabsData.findIndex(({ tabId }) => tabId === tabAnchor),
    0
  )

  if (isLoading || !team) return <Loading />

  return (
    <Tabs
      data={tabsData}
      currentTabIndex={tabAnchorIndex}
      onTabClick={({ index }) => {
        const tabData = tabsData.at(index)
        if (!isDefined(tabData)) return
        location.hash = `#${tabData.tabId}`
      }}
    />
  )
}
export { TeamDetails }
