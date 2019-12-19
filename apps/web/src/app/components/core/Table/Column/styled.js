import styled from 'styled-components'
import { getFont } from 'app/helpers/theme'

export const MAX_COLUMNS = 12

const getColumnSize = ({ size }) => size
  ? `${(size * 100) / MAX_COLUMNS}%`
  : 'unset'

export const TableCell = styled.td`
  padding: 0 20px;
  width: ${getColumnSize};
  && {
    font-size: 13px;
    font-family:${getFont('robotoDefault')}
  }
`
