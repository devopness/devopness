import React, { useEffect, useMemo, useState } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import type { ProgressViewerHeaderData } from 'src/components/ProgressViewerHeader'
import ProgressViewerHeaderComponent from 'src/components/ProgressViewerHeader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useAction from 'src/services/hooks/action'

const MODULE_ICONS = {
  [SdkModels.ResourceType.Application]: {
    iconName: 'devices',
    bgColorIcon: getColor('applications'),
  },
  [SdkModels.ResourceType.Deployment]: {
    iconName: 'devices',
    bgColorIcon: getColor('applications'),
  },
  [SdkModels.ResourceType.SslCertificate]: {
    iconName: 'devices',
    bgColorIcon: getColor('applications'),
  },
  [SdkModels.ResourceType.Cronjob]: {
    iconName: 'alarmOn',
    bgColorIcon: getColor('cronJob'),
  },
  [SdkModels.ResourceType.Daemon]: {
    iconName: 'eye2Line',
    bgColorIcon: getColor('daemon'),
  },
  [SdkModels.ResourceType.NetworkRule]: {
    iconName: 'security',
    bgColorIcon: getColor('networkRule'),
  },
  [SdkModels.ResourceType.Server]: {
    iconName: 'server',
    bgColorIcon: getColor('server'),
  },
  [SdkModels.ResourceType.Service]: {
    iconName: 'fillGearFill',
    bgColorIcon: getColor('service'),
  },
  [SdkModels.ResourceType.SshKey]: {
    iconName: 'key',
    bgColorIcon: getColor('sshKey'),
  },
  [SdkModels.ResourceType.Network]: {
    iconName: 'network',
    bgColorIcon: getColor('network'),
  },
  // TODO: Fix 'iconName' and 'bgColorIcon' once 'Subnet' is implemented in front-end
  [SdkModels.ResourceType.Subnet]: {
    iconName: 'network',
    bgColorIcon: getColor('network'),
  },
}

const getModuleIcon = (resourceType: SdkModels.ResourceType | undefined) => {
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
      onError(error) {
        const isunauthorizedAction = error.status === 403
        if (isunauthorizedAction) {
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
  }, [
    openedAction?.status,
  ])

  const progressViewerHeader: ProgressViewerHeaderData = useMemo(
    () => ({
      actionTypeHumanReadable: openedAction?.type_human_readable || '',
      moduleName: openedAction?.resource?.type_human_readable || '',
      moduleIcon: getModuleIcon(openedAction?.resource?.type),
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
    }),
    [
      openedAction,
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
      isLoading={progressViewerHeader.isLoading}
      showModuleSubDescription={progressViewerHeader.showModuleSubDescription}
    />
  )
}

export default ProgressViewerHeader
