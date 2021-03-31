import React, { PropsWithChildren, useMemo } from 'react'

import { TableCellWrapper, TableCellIcon, TableCellValue } from './styled'
import iconLoader from '../../helpers/iconLoader'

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

export default CellWrapper
