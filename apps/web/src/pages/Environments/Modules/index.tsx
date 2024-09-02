import React, { useMemo, useState } from 'react'

import Card from 'src/components/Card'
import CardContainer from 'src/components/Container/Card'
import {
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  formatResourceTypePluralToGetEnvironmentResponse,
  resourceTypeToIcon,
  formatResourceTypePluralToSingular,
  environmentResourceTypePluralOptions,
} from 'src/constants/resourceTypes'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import { CardList } from 'src/pages/Projects/Dashboard'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

interface EnvironmentModulesPageProps {
  projectId: string
  environmentId: string
}

function EnvironmentModulesPage({
  projectId,
  environmentId,
}: EnvironmentModulesPageProps) {
  const { notifyWarning } = useNotifications()
  const [
    shouldNotify,
    setShouldNotify,
  ] = useState(true)
  const { data: environment, isLoading } = useBreadcrumbState(
    useEnvironment(int(environmentId), {
      revalidateOnFocus: true,
      revalidateIfStale: true,
      onSuccess: ({ data: environmentData }) => {
        if (shouldNotify && environmentData.is_archived) {
          notifyWarning(
            'Environment Archived: This environment is currently in read-only mode. Unarchive to restore full access and functionalities'
          )
          setShouldNotify(false)
        }
      },
    })
  )

  const pathToProjectEnvironment = useMemo(
    () =>
      joinPaths([
        '/',
        'projects',
        projectId as ':projectId',
        'environments',
        environmentId as ':environmentId',
      ]),
    [
      projectId,
      environmentId,
    ]
  )

  const environmentModules = useMemo(
    () =>
      environmentResourceTypePluralOptions.map((resourceTypePlural) => {
        const resourceType =
          formatResourceTypePluralToSingular(resourceTypePlural)
        const resourceTypeAccessor =
          formatResourceTypePluralToGetEnvironmentResponse(resourceTypePlural)

        return {
          icon: resourceTypeToIcon[resourceType],
          color: resourceTypeToColor[resourceType],
          backgroundColor: resourceTypeToBackgroundColor[resourceType],
          label: resourceTypePluralToHumanReadablePlural[resourceTypePlural],
          viewUrl: joinPaths([
            pathToProjectEnvironment,
            resourceTypePlural,
          ]),
          actionButtonUrl: joinPaths([
            pathToProjectEnvironment,
            resourceTypePlural,
            'add',
          ]),
          indicator:
            isDefined(environment) &&
            isObjectKeyValidator(environment)(resourceTypeAccessor)
              ? environment[resourceTypeAccessor].length
              : 0,
        } as const satisfies React.ComponentPropsWithoutRef<
          typeof CardList
        >['data'][number]
      }),
    [
      pathToProjectEnvironment,
      environment,
    ]
  )

  return (
    <CardContainer>
      <CardList
        data={environmentModules}
        isLoadingCount={isLoading}
      />
    </CardContainer>
  )
}

export { EnvironmentModulesPage }
