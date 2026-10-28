import { useMemo } from 'react'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import { CardContent, CardList, Tabs } from '@devopness/ui-react'
import type { CardListProps } from '@devopness/ui-react'
import { Link, useLocation } from '@tanstack/react-router'
import { CustomDevopnessLink } from 'src/components/NavigationLink/styled'
import { TeamMembershipsSummary } from 'src/components/Teams/TeamMembershipsSummary'
import type {
  CardContentResourceTypePlural,
  ResourceType,
} from 'src/constants/resourceTypes'
import {
  CARD_CONTENT_PREVIEW_LENGTH,
  organizationOwnerOnlyResourceTypes,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import { useResourceList } from 'src/hooks/useResourceList'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import useProject from 'src/services/hooks/project'
import { joinPaths } from 'src/utils/joinPaths'
import { resolveCardContentProps } from 'src/utils/resolveCardContentProps'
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

  const resourceTypePlurals = useMemo(
    () =>
      project?.resource_summary?.map(
        ({ resource_type_plural }) =>
          resource_type_plural as CardContentResourceTypePlural
      ) ?? [],
    [project]
  )

  const resourceLists = useResourceList({
    resourceType: resourceTypePlurals,
    projectId,
    page: 1,
    perPage: CARD_CONTENT_PREVIEW_LENGTH,
  })

  // Special case: resources that can only be managed by organization owners
  const hasOrganizationOwnerOnlyResource = resourceTypePlurals.some((type) =>
    organizationOwnerOnlyResourceTypes.includes(type)
  )
  const { data: isProjectOwner, isLoading: isLoadingIsProjectOwner } =
    useIsProjectOwner(hasOrganizationOwnerOnlyResource ? projectId : undefined)

  const modulesData = useMemo(
    () =>
      project?.resource_summary?.map(
        ({
          resource_type,
          resource_type_plural,
          resource_type_human_readable,
          resource_type_human_readable_plural,
          summary,
        }) => {
          const resourceTypePluralTyped =
            resource_type_plural as CardContentResourceTypePlural
          const { data, isLoading, isError } =
            resourceLists[resourceTypePluralTyped]
          const isOrganizationOwnerOnlyResource =
            organizationOwnerOnlyResourceTypes.includes(resourceTypePluralTyped)

          const cardBasePath = joinPaths([basePath, resourceTypePluralTyped])

          return {
            backgroundColor:
              resourceTypeToBackgroundColor[resource_type as ResourceType],
            children: (
              <CardContent
                {...resolveCardContentProps({
                  basePath: cardBasePath,
                  maxLength: CARD_CONTENT_PREVIEW_LENGTH,
                  resourceType: resource_type,
                  resourceTypeLabelSingular: resource_type_human_readable,
                  resourceTypeLabelPlural: resource_type_human_readable_plural,
                  resources: data,
                  isLoadingResources: isLoading,
                  isLoadingPermissions,
                  isError,
                  isUserAllowedTo,
                  isProjectOwner: isOrganizationOwnerOnlyResource
                    ? {
                        data: isProjectOwner,
                        isLoading: isLoadingIsProjectOwner,
                      }
                    : undefined,
                })}
                linkAs={CustomDevopnessLink}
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
                  to: cardBasePath,
                },
                linkAs: Link,
              },
            ],
            addUrl: {
              to: `${cardBasePath}/add`,
              target: '_self',
              disabled: isOrganizationOwnerOnlyResource
                ? !isLoadingIsProjectOwner && !isProjectOwner
                : !isLoadingPermissions &&
                  !isUserAllowedTo(`${resource_type}:create`),
              disabledTooltip: isOrganizationOwnerOnlyResource
                ? `Only the organization owner can manage ${resource_type_human_readable_plural}.`
                : `You don't have permission to create ${resource_type_human_readable}`,
              tooltip: `Add ${resource_type_human_readable}`,
              as: Link,
            },
            icon: resourceTypeToIcon[resource_type as ResourceType],
            indicator: summary.count,
            label: resource_type_human_readable_plural,
            url: {
              target: '_self',
              to: cardBasePath,
              as: Link,
            },
          } satisfies CardListProps['data'][number]
        }
      ) ?? [],
    [
      basePath,
      isLoadingIsProjectOwner,
      isLoadingPermissions,
      isProjectOwner,
      isUserAllowedTo,
      project,
      resourceLists,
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
