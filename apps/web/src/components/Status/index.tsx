import React, { memo } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import { IconContent, StatusContent } from './styled'
import iconLoader, { IconType } from 'src/helpers/iconLoader'
import { Colors } from 'src/helpers/theme'

interface StatusItem {
  icon: IconType
  status: SdkModels.ActionStatus
  color: Colors
}

const STATUS_LIST: StatusItem[] = [
  {
    icon: 'checkCircle',
    status: SdkModels.ActionStatus.Completed,
    color: 'success50',
  },
  {
    icon: 'error',
    status: SdkModels.ActionStatus.Failed,
    color: 'failed50',
  },
  {
    icon: 'loading',
    status: SdkModels.ActionStatus.Pending,
    color: 'gray50',
  },
  {
    icon: 'lens',
    status: SdkModels.ActionStatus.InProgress,
    color: 'progress50',
  },
  {
    icon: 'snooze',
    status: SdkModels.ActionStatus.Queued,
    color: 'queued50',
  },
]

export const getStatusColor = (
  statusName: SdkModels.ActionStatus
): StatusItem => {
  const defaultStatusObject = {
    icon: 'more',
    color: 'gray50',
  }
  const statusObject = STATUS_LIST.find(
    ({ status }) => status === statusName
  ) as StatusItem

  return statusObject || defaultStatusObject
}

interface StatusProps {
  status: SdkModels.ActionStatus
  statusHumanReadable: string
}
export const Status = ({ status, statusHumanReadable }: StatusProps) => {
  const { icon, color } = getStatusColor(status)
  // Check if status is waiting to fix icon size
  const isStatusWaiting = status === SdkModels.ActionStatus.Pending

  return (
    <StatusContent>
      <IconContent color={color}>
        {iconLoader(icon, isStatusWaiting ? 2 : 13)}
      </IconContent>
      <span>{statusHumanReadable}</span>
    </StatusContent>
  )
}

export default memo(Status)
