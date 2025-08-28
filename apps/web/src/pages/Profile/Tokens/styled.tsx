import { DetailsContent } from 'src/components/ViewDetails'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import type { Color } from 'src/helpers/theme'
import type { UsersPersonalAccessTokenStatus } from 'src/services/hooks/user/userTokens'

const statusToIcon = {
  active: 'success',
  expired: 'warning',
  revoked: 'error',
} as const satisfies Record<UsersPersonalAccessTokenStatus, IconType>

const statusToColor = {
  active: 'green.600',
  expired: 'orange.500',
  revoked: 'red.400',
} as const satisfies Record<UsersPersonalAccessTokenStatus, Color>

function Status({ status }: { status: UsersPersonalAccessTokenStatus }) {
  const icon = {
    name: statusToIcon[status],
    color: getColor(statusToColor[status]),
    size: 18,
  }

  const statusHumanReadable = status.replace(
    /\w\S*/g,
    (text) => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
  )

  return (
    <DetailsContent
      value={statusHumanReadable}
      icon={icon}
    />
  )
}

export { Status }
