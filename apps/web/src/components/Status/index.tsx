import React, { memo } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import { IconContent, StatusContent } from './styled'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'

interface StatusItem {
  icon: IconType
  status: SdkModels.ActionStatus
  color: Color
}

const STATUS_LIST: StatusItem[] = [
  {
    icon: 'checkCircle',
    status: SdkModels.ActionStatus.Completed,
    color: 'tailwind.green.600',
  },
  {
    icon: 'error',
    status: SdkModels.ActionStatus.Failed,
    color: 'tailwind.red.500',
  },
  {
    icon: 'loading',
    status: SdkModels.ActionStatus.Pending,
    color: 'tailwind.yellow.600',
  },
  {
    icon: 'pending',
    status: SdkModels.ActionStatus.Waiting,
    color: 'tailwind.yellow.600',
  },
  {
    icon: 'lens',
    status: SdkModels.ActionStatus.InProgress,
    color: 'tailwind.blue.600',
  },
  {
    icon: 'snooze',
    status: SdkModels.ActionStatus.Queued,
    color: 'tailwind.blue.600',
  },
  {
    icon: 'skip',
    status: SdkModels.ActionStatus.Skipped,
    color: 'tailwind.gray.600',
  },
]

export const getStatusColor = (
  statusName: SdkModels.ActionStatus
): StatusItem => {
  const defaultStatusObject = {
    icon: 'more',
    color: 'tailwind.gray.200',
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
      <IconContent color={color as string}>
        {iconLoader(icon, isStatusWaiting ? 2 : 13)}
      </IconContent>
      <span>{statusHumanReadable}</span>
    </StatusContent>
  )
}

export default memo(Status)
