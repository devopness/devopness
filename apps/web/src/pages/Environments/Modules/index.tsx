import { useParams } from '@reach/router'
import React, { useMemo, useRef } from 'react'

import CardContainer from 'src/components/Container/Card'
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
import { CardLoadEffectGenerator } from 'src/helpers/loadEffectGenerator'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import { CardList } from 'src/pages/Projects/Dashboard'
import { useEnvironment } from 'src/services/hooks/environments'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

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
      environment?.resource_summary?.map(
        ({
          resource_type,
          resource_type_plural,
          resource_type_human_readable_plural,
          summary,
        }) =>
          ({
            icon: resourceTypeToIcon[resource_type as ResourceType],
            color: resourceTypeToColor[resource_type as ResourceType],
            backgroundColor:
              resourceTypeToBackgroundColor[resource_type as ResourceType],
            label: resource_type_human_readable_plural,
            viewUrl: joinPaths([
              pathToProjectEnvironment,
              resource_type_plural as ResourceTypePlural,
            ]),
            actionButtonUrl: joinPaths([
              pathToProjectEnvironment,
              resource_type_plural as ResourceTypePlural,
              'add',
            ]),
            indicator: summary.count,
          }) as const satisfies React.ComponentPropsWithoutRef<
            typeof CardList
          >['data'][number]
      ),
    [
      pathToProjectEnvironment,
      environment,
    ]
  )

  if (!environmentModules) {
    return <CardLoadEffectGenerator numberOfCards={11} />
  }

  return (
    <CardContainer>
      <CardList
        data={environmentModules}
        isLoading={isLoading}
        isError={isError}
      />
    </CardContainer>
  )
}

export { EnvironmentModulesPage }
