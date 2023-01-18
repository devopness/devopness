import React, { PropsWithChildren, memo } from 'react'

import { TableCellWrapper, TableCellIcon, TableCellValue } from './styled'
import iconLoader, { IconType } from 'src/helpers/iconLoader'

interface CellWrapperProps {
  icon?: IconType
  value: any
  iconColor?: string
  iconBackgroundColor?: string
}

const CellWrapper = ({
  icon,
  value,
  iconBackgroundColor = 'transparent',
  iconColor = 'white',
  children,
}: PropsWithChildren<CellWrapperProps>) => {
  return (
    <TableCellWrapper>
      {children ? (
        <TableCellIcon iconBackgroundColor={iconBackgroundColor}>
          {children}
        </TableCellIcon>
      ) : (
        icon && (
          <TableCellIcon iconBackgroundColor={iconBackgroundColor}>
            {iconLoader(icon, 12, iconColor)}
          </TableCellIcon>
        )
      )}
      <TableCellValue>{value}</TableCellValue>
    </TableCellWrapper>
  )
}

export default memo(CellWrapper)
