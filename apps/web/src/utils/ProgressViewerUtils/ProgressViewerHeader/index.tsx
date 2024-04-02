import React, { useEffect, useMemo, useState } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import type { ProgressViewerHeaderData } from 'src/components/ProgressViewerHeader'
import ProgressViewerHeaderComponent from 'src/components/ProgressViewerHeader'
import type { ResourceType } from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useAction from 'src/services/hooks/action'

const MODULE_ICONS = {
  [SdkModels.ResourceType.Application]: {
    iconName: 'devices',
    bgColorIcon: getColor('tailwind.purple.500'),
  },
  [SdkModels.ResourceType.Deployment]: {
    iconName: 'devices',
    bgColorIcon: getColor('tailwind.purple.500'),
  },
  [SdkModels.ResourceType.SslCertificate]: {
    iconName: 'devices',
    bgColorIcon: getColor('tailwind.purple.500'),
  },
  [SdkModels.ResourceType.Cronjob]: {
    iconName: 'alarmOn',
    bgColorIcon: getColor('tailwind.yellow.700'),
  },
  [SdkModels.ResourceType.Daemon]: {
    iconName: 'eye2Line',
    bgColorIcon: getColor('tailwind.cyan.950'),
  },
  [SdkModels.ResourceType.NetworkRule]: {
    iconName: 'security',
    bgColorIcon: getColor('tailwind.orange.500'),
  },
  [SdkModels.ResourceType.Server]: {
    iconName: 'server',
    bgColorIcon: getColor('tailwind.blue.500'),
  },
  [SdkModels.ResourceType.Service]: {
    iconName: 'fillGearFill',
    bgColorIcon: getColor('tailwind.brown.400'),
  },
  [SdkModels.ResourceType.SshKey]: {
    iconName: 'key',
    bgColorIcon: getColor('tailwind.red.400'),
  },
  [SdkModels.ResourceType.Network]: {
    iconName: 'network',
    bgColorIcon: getColor('tailwind.cyan.350'),
  },
  [SdkModels.ResourceType.Subnet]: {
    iconName: 'network',
    bgColorIcon: getColor('tailwind.cyan.350'),
  },
}

const getModuleIcon = (resourceType: ResourceType | undefined) => {
  if (resourceType) {
    return MODULE_ICONS[resourceType]
  }
  return MODULE_ICONS.application
}

const getFormattedDate = (date: string | null | undefined) => {
  if (date) {
    return moment(date).format('MMMM DD, YYYY, HH:mm:ss')
  }
  return ''
}

interface ProgressViewerHeaderProps {
  actionId: string
}

const buildModuleSubDescription = (
  moduleName: string,
  actionTypeHumanReadable: string
) => `${moduleName}: ${actionTypeHumanReadable}`
function ProgressViewerHeader({ actionId }: ProgressViewerHeaderProps) {
  const [
    pollData,
    setPollData,
  ] = useState(true)
  const { navigate, location } = useLocation()
  const { notifyError403 } = useNotifications()
  const { openedAction, isLoading } = useBreadcrumbState(
    useAction(actionId, {
      refreshInterval: pollData ? 10000 : 0,
      refreshWhenHidden: pollData,
      onError: (error) => {
        const isUnauthorizedAction = error.status === 403
        if (isUnauthorizedAction) {
          const hasValidHistory = location?.state?.previous_href
          hasValidHistory ? navigate(-1) : navigate('/projects')
          notifyError403(error)
        }
      },
    })
  )
  const { Failed, Completed } = SdkModels.ActionStatus

  useEffect(() => {
    const isActionFinished = [
      Failed,
      Completed,
    ].includes(openedAction?.status)
    setPollData(!isActionFinished)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    openedAction?.status,
  ])

  const progressViewerHeader: ProgressViewerHeaderData = useMemo(
    () => ({
      actionTypeHumanReadable: openedAction?.type_human_readable || '',
      moduleName: openedAction?.resource?.type_human_readable || '',
      // TODO: remove this after virtual host support has been added
      // @see {@link https://devopness.atlassian.net/browse/DVN-14160 | DVN-14160}
      moduleIcon: getModuleIcon(openedAction?.resource?.type as ResourceType),
      registeredModuleName: openedAction?.resource?.data?.name,
      showModuleSubDescription: true,
      environmentName: openedAction?.environment?.name || '',
      status: openedAction?.status || SdkModels.ActionStatus.Pending,
      statusHumanReadable: openedAction?.status_human_readable || 'Pending',
      startedAt: getFormattedDate(openedAction?.started_at),
      triggeredBy: openedAction?.triggered_from?.name || '',
      successCounter: openedAction?.summary?.targets.completed || 0,
      failedCounter: openedAction?.summary?.targets.failed || 0,
      isLoading,
      data: openedAction?.action_data,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      openedAction,
    ]
  )

  // This piece of code is a prototype to show relevant additional information in `Action` page (for more details, see: https://devopness.atlassian.net/browse/DVN-13352)
  // In this case, only show for `Application` resource type, that has a `commit` information (for more details, see: https://devopness.atlassian.net/browse/DVN-12561)
  // This is a temporary solution, and will be refactored in the future, following best practices, like:
  // - Solution more generic for all resource types
  const moduleSubDescriptions = useMemo(
    () => [
      {
        content: buildModuleSubDescription(
          progressViewerHeader.moduleName,
          progressViewerHeader.actionTypeHumanReadable
        ),
      },
      {
        content: progressViewerHeader?.data?.commit.message,
        link: progressViewerHeader?.data?.commit.url,
      },
    ],
    [
      progressViewerHeader.moduleName,
      progressViewerHeader.actionTypeHumanReadable,
      progressViewerHeader?.data?.commit.message,
      progressViewerHeader?.data?.commit.url,
    ]
  )

  return (
    <ProgressViewerHeaderComponent
      actionTypeHumanReadable={progressViewerHeader.actionTypeHumanReadable}
      moduleName={progressViewerHeader.moduleName}
      moduleIcon={progressViewerHeader.moduleIcon}
      registeredModuleName={progressViewerHeader.registeredModuleName}
      environmentName={progressViewerHeader.environmentName}
      status={progressViewerHeader.status}
      statusHumanReadable={progressViewerHeader.statusHumanReadable}
      startedAt={progressViewerHeader.startedAt}
      triggeredBy={progressViewerHeader.triggeredBy}
      successCounter={progressViewerHeader.successCounter}
      failedCounter={progressViewerHeader.failedCounter}
      moduleSubDescription={moduleSubDescriptions}
      isLoading={progressViewerHeader.isLoading}
      showModuleSubDescription={progressViewerHeader.showModuleSubDescription}
    />
  )
}

export default ProgressViewerHeader
export { buildModuleSubDescription }
