import React, { memo } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import { IconContent, StatusContent } from './styled'
import iconLoader, { IconType } from 'src/helpers/iconLoader'

interface StatusItem {
  icon: IconType
  status: string
  label: string
  color: string
}

const STATUS_LIST: StatusItem[] = [
  {
    icon: 'checkCircle',
    status: 'completed',
    label: 'Success',
    color: 'success50',
  },
  { icon: 'error', status: 'failed', label: 'Failed', color: 'failed50' },
  { icon: 'snooze', status: 'pending', label: 'Waiting', color: 'gray50' },
  {
    icon: 'lens',
    status: 'in-progress',
    label: 'In progress',
    color: 'progress50',
  },
]

export const getStatusColor = (
  statusName: SdkModels.ActionStatus
): StatusItem => {
  const statusObject = STATUS_LIST.find(
    ({ status }) => status === statusName
  ) as StatusItem
  return statusObject
}

interface StatusProps {
  status: SdkModels.ActionStatus
}
export const Status = ({ status }: StatusProps) => {
  const { icon, label, color } = getStatusColor(status)

  return (
    <StatusContent>
      <IconContent color={color}>{iconLoader(icon, 13)}</IconContent>
      <span>{label}</span>
    </StatusContent>
  )
}

export default memo(Status)
