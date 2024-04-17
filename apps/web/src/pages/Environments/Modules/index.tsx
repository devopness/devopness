import React, { useMemo, useState } from 'react'

import Card from 'src/components/Card'
import CardContainer from 'src/components/Container/Card'
import type { ResourceType } from 'src/constants/resourceTypes'
import {
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypePluralToGetEnvironmentResponse,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

interface ListCardsProps {
  environmentModules: {
    icon: IconType
    color: any
    backgroundColor: any
    label: string
    pathRight: string
    pathLeft: string
    indicator: number
  }[]
  isLoadingCount: boolean
}

function ListCards({ environmentModules, isLoadingCount }: ListCardsProps) {
  const { navigate } = useLocation()

  const handleNavigateTo = (modulePath: string) => () => {
    navigate(modulePath)
  }

  const indicatorElement = isLoadingCount
    ? iconLoader('loading', 2, 'tailwind.gray.400')
    : undefined
  const indicatorColor = isLoadingCount
    ? getColor('tailwind.gray.400')
    : undefined

  return (
    <React.Fragment>
      {environmentModules.map((environmentModule) => (
        <Card
          id={`environment_module_card_${environmentModule.label}`}
          key={environmentModule.label}
          title={environmentModule.label}
          avatarWrapperBackgroundColor={environmentModule.color}
          headerBackgroundColor={environmentModule.backgroundColor}
          headerBorderBottomColor={environmentModule.color}
          showIndicator
          showViewButton
          /**
           * TODO: remove condition after DVN-14179 is completed
           *
           * @see {@link https://devopness.atlassian.net/browse/DVN-14179 | DVN-14179}
           */
          showActionButton={
            !environmentModule.pathLeft.includes('ssl-certificates')
          }
          indicator={indicatorElement ?? environmentModule.indicator}
          indicatorColor={indicatorColor}
          viewUrl={environmentModule.pathRight}
          onClickAction={handleNavigateTo(environmentModule.pathLeft)}
          icon={environmentModule.icon}
          actionButton="add"
          hideSubtitle
        />
      ))}
    </React.Fragment>
  )
}

const ENVIRONMENT_MODULES = [
  'network',
  'server',
  'application',
  'service',
  'ssh-key',
  'cronjob',
  'daemon',
  'network-rule',
  'virtual-host',
  'ssl-certificate',
] as const satisfies ResourceType[]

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

  const environmentModules: ListCardsProps['environmentModules'] = useMemo(
    () =>
      ENVIRONMENT_MODULES.map((resourceType) => {
        const resourceTypePlural = `${resourceType}s` as const
        const resourceTypeAccessor =
          resourceTypePluralToGetEnvironmentResponse[resourceTypePlural]

        return {
          icon: resourceTypeToIcon[resourceType],
          color: getColor(resourceTypeToColor[resourceType]),
          backgroundColor: getColor(
            resourceTypeToBackgroundColor[resourceType]
          ),
          label: resourceTypePluralToHumanReadablePlural[resourceTypePlural],
          pathRight: joinPaths([
            pathToProjectEnvironment,
            resourceTypePlural,
          ]),
          pathLeft: joinPaths([
            pathToProjectEnvironment,
            resourceTypePlural,
            'add',
          ]),
          indicator:
            isDefined(environment) &&
            isObjectKeyValidator(environment)(resourceTypeAccessor)
              ? environment[resourceTypeAccessor].length
              : 0,
        }
      }),
    [
      pathToProjectEnvironment,
      environment,
    ]
  )

  return (
    <CardContainer>
      <ListCards
        environmentModules={environmentModules}
        isLoadingCount={isLoading}
      />
    </CardContainer>
  )
}

export { EnvironmentModulesPage }
