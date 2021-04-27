import styled from 'styled-components'

interface CellIconProps {
  iconBackgroundColor?: string
}

export const TableCellWrapper = styled.div`
  display: flex;
  align-items: center;
`

export const TableCellValue = styled.div`
  user-select: all;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const TableCellIcon = styled.div<CellIconProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
  border-radius: 5px;
  color: white;
  background-color: ${(props) => props.iconBackgroundColor};
  margin-right: 10px;
`
