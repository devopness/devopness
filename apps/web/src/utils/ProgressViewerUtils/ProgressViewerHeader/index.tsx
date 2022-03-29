import React, { useEffect, useMemo, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { getColor } from 'src/helpers/theme'

import useAction from 'src/services/hooks/action'

import ProgressViewerHeaderComponent, {
  ProgressViewerHeaderData,
} from 'src/components/ProgressViewerHeader'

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
    bgColorIcon: getColor('network'),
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

const ProgressViewerHeader = ({ actionId }: ProgressViewerHeaderProps) => {
  const [pollData, setPollData] = useState(true)
  const { openedAction, loading } = useBreadcrumbState(
    useAction(actionId, {
      refreshInterval: pollData ? 10000 : 0,
      refreshWhenHidden: pollData,
    })
  )
  const { Failed, Completed } = SdkModels.ActionStatus

  useEffect(() => {
    const isActionFinished = [Failed, Completed].includes(openedAction?.status)
    setPollData(!isActionFinished)
  }, [openedAction?.status])

  const progressViewerHeader: ProgressViewerHeaderData = useMemo(
    () => ({
      actionName: openedAction?.type_human_readable || '',
      moduleName: openedAction?.resource?.type_human_readable || '',
      moduleIcon: getModuleIcon(openedAction?.resource?.type),
      registeredModuleName: openedAction?.resource?.data?.name,
      showModuleSubDescription: false,
      environmentName: openedAction?.environment?.name || '',
      status: openedAction?.status || SdkModels.ActionStatus.Pending,
      startedAt: getFormattedDate(openedAction?.started_at),
      triggeredBy: openedAction?.triggered_by_user?.name || '',
      successCounter: openedAction?.summary?.servers.completed || 0,
      failedCounter: openedAction?.summary?.servers.failed || 0,
      isLoading: loading,
    }),
    [openedAction]
  )

  return (
    <ProgressViewerHeaderComponent
      actionName={progressViewerHeader.actionName}
      moduleName={progressViewerHeader.moduleName}
      moduleIcon={progressViewerHeader.moduleIcon}
      registeredModuleName={progressViewerHeader.registeredModuleName}
      showModuleSubDescription={progressViewerHeader.showModuleSubDescription}
      environmentName={progressViewerHeader.environmentName}
      status={progressViewerHeader.status}
      startedAt={progressViewerHeader.startedAt}
      triggeredBy={progressViewerHeader.triggeredBy}
      successCounter={progressViewerHeader.successCounter}
      failedCounter={progressViewerHeader.failedCounter}
      isLoading={progressViewerHeader.isLoading}
    />
  )
}

export default ProgressViewerHeader
