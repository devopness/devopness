import styled from 'styled-components'
import { getColor, getFont, getOpacity } from 'app/helpers/theme'

export const Table = styled.table`
  width: 100%;
  border-spacing: 0;
  margin-bottom: 20px;
  font-family: ${getFont('robotoDefault')};
`

export const TableRow = styled.tr`
  height: 64px;
`

export const TableHeaderRow = styled(TableRow)`
  background-color: ${getOpacity(getColor('primary'), 0.4)};
`

export const TableHeaderCell = styled.td`
  vertical-align: bottom;
  padding: 10px 20px;
`
