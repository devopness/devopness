import type { PropsWithChildren } from 'react'
import React, { memo } from 'react'
import { Tooltip } from '@devopness/ui-react'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { isDefined } from 'src/utils/type-guards'

import { TableCellIcon, TableCellValue, TableCellWrapper } from './styled'

interface CellWrapperProps {
  icon?: IconType | Exclude<React.ReactNode, string>
  value: any
  iconSize?: number
  iconColor?: string
  iconBackgroundColor?: string
  iconTooltip?: string
}

function CellWrapper({
  icon,
  iconSize,
  value,
  iconBackgroundColor = 'transparent',
  iconColor = 'white',
  iconTooltip,
  children,
}: PropsWithChildren<CellWrapperProps>) {
  return (
    <TableCellWrapper>
      {children ? (
        <TableCellIcon $iconBackgroundColor={iconBackgroundColor}>
          {children}
        </TableCellIcon>
      ) : (
        icon && (
          <Tooltip
            title={iconTooltip ?? ''}
            disableHover={!isDefined(iconTooltip)}
            disableFocusListener={!isDefined(iconTooltip)}
            disableTouchListener={!isDefined(iconTooltip)}
            disableHoverListener={!isDefined(iconTooltip)}
          >
            <TableCellIcon $iconBackgroundColor={iconBackgroundColor}>
              {typeof icon === 'string'
                ? iconLoader(icon as IconType, iconSize || 12, iconColor)
                : icon}
            </TableCellIcon>
          </Tooltip>
        )
      )}
      <TableCellValue>{value}</TableCellValue>
    </TableCellWrapper>
  )
}

export default memo(CellWrapper)
