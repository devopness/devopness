import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { DetailsContent } from 'src/components/ViewDetails'
import { actionStatusToColor, actionStatusToIcon } from 'src/constants/action'
import { getColor } from 'src/helpers/theme'
import { typedMemo } from 'src/utils/type-guards'

interface StatusProps {
  status: `${SdkModels.ActionStatus}`
  statusHumanReadable: string
  statusReasonHumanReadable: string
}

function Status({
  status,
  statusHumanReadable,
  statusReasonHumanReadable,
}: StatusProps) {
  const icon = {
    name: actionStatusToIcon[status],
    color: getColor(actionStatusToColor[status]),
  }

  return (
    <DetailsContent
      value={statusHumanReadable}
      icon={icon}
      tooltip={{
        value: statusReasonHumanReadable,
      }}
    />
  )
}

export default typedMemo(Status)
