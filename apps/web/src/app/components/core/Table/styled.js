import styled from 'styled-components'
import { getColor, getFont, getOpacity } from 'app/helpers/theme'

export const Table = styled.table`
  width: 100%;
  border-spacing: 0;
  margin-bottom: 20px;
  font-family: ${getFont('robotoDefault')};
  font-size: .8em;
  color: ${getColor('secondary')};
`

export const TableRow = styled.tr`
  height: 2em;
`

export const TableHeaderRow = styled(TableRow)`
  background-color: ${getOpacity(getColor('secondaryVariant'), 0.4)};
  text-transform: uppercase
  border: 1px solid ${getColor('primary')};
  font-size: .8em;
  height: ${props => props.bigHeader && '5em'};
`

export const TableHeaderCell = styled.td`
  vertical-align: bottom;
  padding: 10px 20px;
`
