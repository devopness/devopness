import React, { useMemo, useRef } from 'react'

import { Tabs } from '@devopness/ui-react'
import { useParams } from '@reach/router'

import { TeamMembershipsSummary } from '../Teams/Summary'
import type {
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import type { CardListProps } from 'src/pages/Projects/Dashboard/CardList'
import { CardContent, CardList } from 'src/pages/Projects/Dashboard/CardList'
import { TabTableWrapper } from 'src/pages/Resources/Details/styled'
import { useEnvironment } from 'src/services/hooks/environments'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type EnvironmentModulesParams = Pick<RouteParams, 'projectId' | 'environmentId'>

function EnvironmentModulesPage() {
  const params = useParams<EnvironmentModulesParams>()
  const { notifyWarning } = useNotifications()
  const shouldNotify = useRef(true)
  const {
    data: environment,
    isLoading,
    isError,
  } = useBreadcrumbState(
    useEnvironment(int(params.environmentId), {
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
    () =>
      joinPaths([
        '/',
        'projects',
        params.projectId as ':projectId',
        'environments',
        params.environmentId as ':environmentId',
      ]),
    [
      params.projectId,
      params.environmentId,
    ]
  )

  const environmentModules = useMemo(
    () =>
      environment?.resource_summary
        ?.filter(
          /**
           * Disable team-membership module on environment details view
           *
           * Otherwise, it would be included as a environment module card
           */
          ({ resource_type }) => resource_type !== 'team-membership'
        )
        .map(
          ({
            resource_type,
            resource_type_plural,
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
                  parentResourceId={params.environmentId}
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
      params.environmentId,
      pathToProjectEnvironment,
    ]
  )

  const tabsData = [
    {
      tabId: 'resources',
      label: 'Environment Resources',
      component: (
        <TabTableWrapper>
          <CardList
            data={environmentModules}
            isLoading={isLoading}
            isError={isError}
            loadingCardsCount={11}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'teams',
      label: 'Teams',
      component: (
        <TabTableWrapper>
          <TeamMembershipsSummary />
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

export { EnvironmentModulesPage }
