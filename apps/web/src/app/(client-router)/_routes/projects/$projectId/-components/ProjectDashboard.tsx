import { useMemo } from 'react'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import { Tabs } from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import type { CardListProps } from 'src/components/CardList'
import { CardContent, CardList } from 'src/components/CardList'
import { TeamMembershipsSummary } from 'src/components/Teams/TeamMembershipsSummary'
import type {
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import useProject from 'src/services/hooks/project'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

interface ProjectDashboardProps {
  projectId: number
}

function ProjectDashboard({ projectId }: ProjectDashboardProps) {
  const { pathname } = useLocation()
  const {
    data: project,
    isLoading: isLoadingProject,
    isError: isErrorProject,
  } = useProject(projectId)

  const { isLoading: isLoadingPermissions, isUserAllowedTo } =
    useUserPermissions({ projectId })

  const basePath = pathname as '/projects/:projectId'

  const modulesData = useMemo(
    () =>
      project?.resource_summary?.map(
        ({
          resource_type,
          resource_type_plural,
          resource_type_human_readable,
          resource_type_human_readable_plural,
          summary,
        }) =>
          ({
            backgroundColor:
              resourceTypeToBackgroundColor[resource_type as ResourceType],
            children: (
              <CardContent
                basePath={joinPaths([
                  basePath,
                  resource_type_plural as ResourceTypePlural,
                ])}
                parentResourceType="project"
                parentResourceId={projectId}
                resourceTypePlural={resource_type_plural as ResourceTypePlural}
              />
            ),
            color: resourceTypeToColor[resource_type as ResourceType],
            footer: [
              {
                label: {
                  content: 'view all',
                  style: {
                    fontSize: '0.813rem',
                  },
                },
                url: {
                  target: '_self',
                  to: joinPaths([
                    basePath,
                    resource_type_plural as ResourceTypePlural,
                  ]),
                },
              },
            ],
            addUrl: {
              to: joinPaths([
                basePath,
                resource_type_plural as ResourceTypePlural,
                'add',
              ]),
              target: '_self',
              disabled:
                !isLoadingPermissions &&
                !isUserAllowedTo(`${resource_type}:create`),
              disabledTooltip: `You don't have permission to create ${resource_type_human_readable}`,
              tooltip: `Add ${resource_type_human_readable}`,
            },
            icon: resourceTypeToIcon[resource_type as ResourceType],
            indicator: summary.count,
            label: resource_type_human_readable_plural,
            url: {
              target: '_self',
              to: joinPaths([
                basePath,
                resource_type_plural as ResourceTypePlural,
              ]),
            },
          }) satisfies CardListProps['data'][number]
      ) ?? [],
    [
      basePath,
      isLoadingPermissions,
      isUserAllowedTo,
      project,
      projectId,
    ]
  )

  const tabsData = [
    {
      tabId: 'resources',
      label: 'Resources',
      component: (
        <TabTableWrapper>
          <CardList
            data={modulesData}
            isLoading={isLoadingProject}
            isError={isErrorProject}
            loadingCardsCount={4}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'teams',
      label: 'Teams',
      component: (
        <TabTableWrapper>
          <TeamMembershipsSummary
            scope="project"
            projectId={projectId}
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

export { ProjectDashboard }
