import React from 'react'

import { TableCellWrapper, TableCellIcon, TableCellValue } from './styled'
import iconLoader from '../../helpers/iconLoader'

interface CellWrapperProps {
  icon?: string;
  value: any;
  iconBackgroundColor?: string;
}

const CellWrapper = ({ icon, value, iconBackgroundColor = 'transparent' }: CellWrapperProps) => (
  <TableCellWrapper>
    {
      icon && (
        <TableCellIcon iconBackgroundColor={iconBackgroundColor}>
          {iconLoader(icon, 12)}
        </TableCellIcon>
      )
    }
    <TableCellValue>{value}</TableCellValue>
  </TableCellWrapper>
)

export default CellWrapper
