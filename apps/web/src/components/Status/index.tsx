import React, { memo } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { IconContent, StatusContent } from './styled'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'
import { getColor } from 'src/helpers/theme'

interface StatusItem {
  status: `${SdkModels.ActionStatus}`
  color: Extract<Color, `tailwind.${string}`>
  icon: IconType
}

const STATUS_LIST: StatusItem[] = [
  {
    status: 'completed',
    color: 'tailwind.green.600',
    icon: 'checkCircle',
  },
  {
    status: 'failed',
    color: 'tailwind.red.500',
    icon: 'error',
  },
  {
    status: 'pending',
    color: 'tailwind.yellow.600',
    icon: 'lens',
  },
  {
    status: 'waiting',
    color: 'tailwind.yellow.600',
    icon: 'pending',
  },
  {
    status: 'in-progress',
    color: 'tailwind.blue.600',
    icon: 'loading',
  },
  {
    status: 'queued',
    color: 'tailwind.blue.600',
    icon: 'snooze',
  },
  {
    status: 'skipped',
    color: 'tailwind.gray.400',
    icon: 'skip',
  },
]

const getStatusColor = (
  statusName: `${SdkModels.ActionStatus}`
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
  status: `${SdkModels.ActionStatus}`
  statusHumanReadable: string
}

function Status({ status, statusHumanReadable }: StatusProps) {
  const { icon, color } = getStatusColor(status)
  /** Check if status uses loading icon to fix size */
  const isLoadingIcon = icon === 'loading'

  return (
    <StatusContent>
      <IconContent>
        {iconLoader(icon, isLoadingIcon ? 2 : 13, getColor(color))}
      </IconContent>
      <span>{statusHumanReadable}</span>
    </StatusContent>
  )
}

export default memo(Status)
export { getStatusColor }
