import React, { useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import { getColor } from 'src/helpers/theme'

import { useActions } from 'src/app/redux/actions'

import ProgressViewerHeaderComponent, {
  ProgressViewerHeaderData,
} from 'src/components/ProgressViewerHeader'

import { ResourceProps } from '../ProgressViewerTable.types'

interface Action extends SdkModels.Action {
  resource: ResourceProps
}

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

const ProgressViewerHeader = () => {
  const { openedAction } = useActions()

  const openedActionData: Action | null = openedAction.data

  const progressViewerHeader: ProgressViewerHeaderData = useMemo(
    () => ({
      actionName: openedActionData?.type_human_readable || '',
      moduleName: openedActionData?.resource?.type_human_readable || '',
      moduleIcon: getModuleIcon(openedActionData?.resource?.type),
      registeredModuleName: openedActionData?.resource?.data?.name || '',
      showModuleSubDescription: false,
      environmentName: openedActionData?.environment?.name || '',
      status: openedActionData?.status || SdkModels.ActionStatus.Pending,
      startedAt: getFormattedDate(openedActionData?.started_at),
      triggeredBy: openedActionData?.triggered_by_user?.name || '',
      successCounter: openedActionData?.summary?.servers.completed || 0,
      failedCounter: openedActionData?.summary?.servers.failed || 0,
      isLoading: openedActionData === null,
    }),
    [openedActionData]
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
