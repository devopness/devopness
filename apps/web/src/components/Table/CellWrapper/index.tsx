import React, { PropsWithChildren, memo } from 'react'

import iconLoader from 'src/helpers/iconLoader'
import { TableCellWrapper, TableCellIcon, TableCellValue } from './styled'

interface CellWrapperProps {
  icon?: string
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
