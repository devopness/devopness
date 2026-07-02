import { useMemo, useRef } from 'react'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import { Tabs } from '@devopness/ui-react'
import { useParams } from '@tanstack/react-router'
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
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import { useTabAnchor } from 'src/hooks/useTabAnchor'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useEnvironment } from 'src/services/hooks/environments'
import { joinPaths } from 'src/utils/joinPaths'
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
    [
      projectId,
      environmentId,
    ]
  )

  const environmentResources = useMemo(
    () =>
      environment?.resource_summary
        ?.filter(
          /**
           * Disable team-membership and credential modules on environment details view
           *
           * Otherwise, they would be included as environment resource cards
           * Both are now implemented as dedicated tabs instead
           */
          ({ resource_type }) =>
            ![
              'credential',
              'team-membership',
            ].includes(resource_type)
        )
        .map(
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
                    pathToProjectEnvironment,
                    resource_type_plural as ResourceTypePlural,
                  ])}
                  parentResourceType="environment"
                  parentResourceId={environmentId}
                  resourceTypePlural={
                    resource_type_plural as ResourceTypePlural
                  }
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
                      pathToProjectEnvironment,
                      resource_type_plural as ResourceTypePlural,
                    ]),
                  },
                },
              ],
              addUrl: {
                to: joinPaths([
                  pathToProjectEnvironment,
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
                  pathToProjectEnvironment,
                  resource_type_plural as ResourceTypePlural,
                ]),
              },
            }) as const satisfies CardListProps['data'][number]
        ) ?? [],
    [
      environment,
      environmentId,
      isLoadingPermissions,
      isUserAllowedTo,
      pathToProjectEnvironment,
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
