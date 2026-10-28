import { useMemo, useRef } from 'react'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import { CardContent, CardList, Tabs } from '@devopness/ui-react'
import type { CardListProps } from '@devopness/ui-react'
import { Link, useParams } from '@tanstack/react-router'
import { CustomDevopnessLink } from 'src/components/NavigationLink/styled'
import { TeamMembershipsSummary } from 'src/components/Teams/TeamMembershipsSummary'
import type {
  CardContentResourceTypePlural,
  ResourceType,
} from 'src/constants/resourceTypes'
import {
  CARD_CONTENT_PREVIEW_LENGTH,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import { useResourceList } from 'src/hooks/useResourceList'
import { useTabAnchor } from 'src/hooks/useTabAnchor'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useEnvironment } from 'src/services/hooks/environments'
import { joinPaths } from 'src/utils/joinPaths'
import { resolveCardContentProps } from 'src/utils/resolveCardContentProps'
import { isDefined } from 'src/utils/type-guards'

import { CredentialsSummary } from './CredentialsSummary'

function EnvironmentResources() {
  const { tabAnchor, setTabAnchor } = useTabAnchor('resources')
  const { projectId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/',
  })
  const { isLoading: isLoadingPermissions, isUserAllowedTo } =
    useUserPermissions({ environmentId })
  const { notifyWarning } = useNotifications()
  const shouldNotify = useRef(true)
  const {
    data: environment,
    isLoading,
    isError,
  } = useBreadcrumbState(
    useEnvironment(environmentId, {
      revalidateOnFocus: true,
      revalidateIfStale: true,
    })
  )

  if (shouldNotify.current && environment?.is_archived) {
    notifyWarning(
      'Environment Archived: This environment is currently in read-only mode. Unarchive to restore full access and functionalities'
    )
    shouldNotify.current = false
  }

  const pathToProjectEnvironment = useMemo(
    () => `/projects/${projectId}/environments/${environmentId}` as '/',
    [projectId, environmentId]
  )

  /**
   * Disable team-membership and credential modules on environment details view
   *
   * Otherwise, they would be included as environment resource cards
   * Both are now implemented as dedicated tabs instead
   */
  const filteredResourceSummary = useMemo(
    () =>
      environment?.resource_summary?.filter(
        ({ resource_type }) =>
          !['credential', 'team-membership'].includes(resource_type)
      ) ?? [],
    [environment]
  )

  const resourceTypePlurals = useMemo(
    () =>
      filteredResourceSummary.map(
        ({ resource_type_plural }) =>
          resource_type_plural as CardContentResourceTypePlural
      ),
    [filteredResourceSummary]
  )

  const resourceLists = useResourceList({
    resourceType: resourceTypePlurals,
    environmentId: Number(environmentId),
    page: 1,
    perPage: CARD_CONTENT_PREVIEW_LENGTH,
  })

  const environmentResources = useMemo(
    () =>
      filteredResourceSummary.map(
        ({
          resource_type,
          resource_type_plural,
          resource_type_human_readable,
          resource_type_human_readable_plural,
          summary,
        }) => {
          const resourceTypePluralTyped =
            resource_type_plural as CardContentResourceTypePlural
          const {
            data,
            isLoading,
            isError: isErrorResources,
          } = resourceLists[resourceTypePluralTyped]

          const cardBasePath = joinPaths([
            pathToProjectEnvironment,
            resourceTypePluralTyped,
          ])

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
                  isError: isErrorResources,
                  isUserAllowedTo,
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
              disabled:
                !isLoadingPermissions &&
                !isUserAllowedTo(`${resource_type}:create`),
              disabledTooltip: `You don't have permission to create ${resource_type_human_readable}`,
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
          } as const satisfies CardListProps['data'][number]
        }
      ),
    [
      filteredResourceSummary,
      isLoadingPermissions,
      isUserAllowedTo,
      pathToProjectEnvironment,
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
            data={environmentResources}
            isLoading={isLoading}
            isError={isError}
            loadingCardsCount={11}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'credentials',
      label: 'Credentials',
      component: (
        <TabTableWrapper>
          <CredentialsSummary
            projectId={projectId}
            environmentId={environmentId}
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
            scope="environment"
            projectId={projectId}
            environmentId={environmentId}
          />
        </TabTableWrapper>
      ),
    },
  ]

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
        setTabAnchor(tabData.tabId)
      }}
    />
  )
}

export { EnvironmentResources }
