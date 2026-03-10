import { TabTableWrapper } from '@components/Resources/Details/styled'
import type { SdkModels } from '@devopness/sdk-js'
import { Button, getColor, Tabs } from '@devopness/ui-react'
import NavigationLink from 'src/components/NavigationLink'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useTeam } from 'src/services/hooks/team'
import { useTeamMemberships } from 'src/services/hooks/teams/teamMembershipList'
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
  const { data: team, isLoading: isLoadingTeam } = useTeam(teamId)

  const {
    data: organizationMemberships,
    isLoading: isLoadingOrganizationMemberships,
  } = useTeamMemberships({ teamId, filterBy: 'organization' })

  const formatDetailsToComponent = (
    team: SdkModels.Team | undefined,
    organizationMemberships: SdkModels.MembershipRelation[]
  ): Details[] => {
    if (!team) return []

    const membership =
      organizationMemberships.length > 0
        ? organizationMemberships[0]
        : undefined

    const organizationRole: Details['items'][0] = isDefined(membership)
      ? {
          label: 'Role',
          isResourceUrl: true,
          tooltip: `The organization ${label.role} grants permissions for organization-wide actions`,
          value: membership.role?.name,
          url: `/@${urlSlug}/roles/${membership.role?.id}`,
        }
      : {
          label: 'Role',
          value: (
            <NavigationLink
              to={`/@${urlSlug}/teams/${teamId}/edit`}
              style={{
                display: 'block',
                marginRight: 'auto',
              }}
              hideUnderline
              hideUnderlineOnHover
            >
              <Button
                noMargin
                noPadding
                typeSize="medium"
                buttonType="borderless"
                color={getColor('purple.800')}
                style={{
                  alignItems: 'start',
                  fontWeight: 500,
                  height: 'auto',
                }}
                noPointerEvents
              >
                Edit team to assign a role
              </Button>
            </NavigationLink>
          ),
          tooltip: {
            value: `This ${label.team} DOES NOT have an organization ${label.role}.
               Without a ${label.role}, ${label.team} members cannot perform organization-wide actions.
               Click \`EDIT TEAM\` to assign a ${label.role}.`,
          },
        }

    const detailsToComponent: Details[] = [
      {
        label: 'Team',
        items: [
          {
            label: 'Name',
            value: team.name,
          },
          organizationRole,
        ],
      },
      {
        label: '',
        items: [
          {
            label: 'Created at',
            value: formatDateTime(team.created_at),
          },
          {
            label: 'Updated at',
            value: formatDateTime(team.updated_at),
          },
          {
            label: 'Created by',
            value: team.created_by_user?.name,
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
          <ViewDetails
            data={formatDetailsToComponent(team, organizationMemberships)}
          />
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

  const isLoading = isLoadingTeam || isLoadingOrganizationMemberships || !team

  if (isLoading) return <Loading />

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
