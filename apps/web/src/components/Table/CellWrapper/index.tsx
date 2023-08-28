import type { PropsWithChildren } from 'react'
import React, { memo } from 'react'

import { TableCellWrapper, TableCellIcon, TableCellValue } from './styled'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'

interface CellWrapperProps {
  icon?: IconType
  value: any
  iconSize?: number
  iconColor?: string
  iconBackgroundColor?: string
}

function CellWrapper({
  icon,
  iconSize,
  value,
  iconBackgroundColor = 'transparent',
  iconColor = 'white',
  children,
}: PropsWithChildren<CellWrapperProps>) {
  return (
    <TableCellWrapper>
      {children ? (
        <TableCellIcon iconBackgroundColor={iconBackgroundColor}>
          {children}
        </TableCellIcon>
      ) : (
        icon && (
          <TableCellIcon iconBackgroundColor={iconBackgroundColor}>
            {iconLoader(icon, iconSize || 12, iconColor)}
          </TableCellIcon>
        )
      )}
      <TableCellValue>{value}</TableCellValue>
    </TableCellWrapper>
  )
}

export default memo(CellWrapper)
