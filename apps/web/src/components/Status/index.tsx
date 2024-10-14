import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { DetailsContent } from 'src/components/ViewDetails'
import { actionStatusToColor, actionStatusToIcon } from 'src/constants/action'
import { getColor } from 'src/helpers/theme'
import { typedMemo } from 'src/utils/type-guards'

interface StatusProps {
  status: `${SdkModels.ActionStatus}`
  statusHumanReadable: string
}

function Status({ status, statusHumanReadable }: StatusProps) {
  const icon = {
    name: actionStatusToIcon[status],
    color: getColor(actionStatusToColor[status]),
  }

  return (
    <DetailsContent
      value={statusHumanReadable}
      icon={icon}
    />
  )
}

export default typedMemo(Status)
