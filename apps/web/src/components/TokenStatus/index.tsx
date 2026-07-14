import type { SdkModels } from '@devopness/sdk-js'
import { ViewDetailsContent } from '@devopness/ui-react'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import type { Color } from 'src/helpers/theme'

const statusToIcon = {
  active: 'success',
  expired: 'warning',
  revoked: 'error',
} as const satisfies Record<SdkModels.ApiTokenStatus, IconType>

const statusToColor = {
  active: 'green.600',
  expired: 'orange.500',
  revoked: 'red.400',
} as const satisfies Record<SdkModels.ApiTokenStatus, Color>

function TokenStatus({ status }: { status: SdkModels.ApiTokenStatus }) {
  const icon = {
    name: statusToIcon[status],
    color: getColor(statusToColor[status]),
  }

  const statusHumanReadable = status.replace(
    /\w\S*/g,
    (text) => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
  )

  return (
    <ViewDetailsContent
      value={statusHumanReadable}
      icon={icon}
    />
  )
}

export { TokenStatus }
