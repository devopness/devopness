import styled from 'styled-components'
import { getColor, getFont } from 'src/helpers/theme'

export const MAX_COLUMNS = 12

const getColumnSize = ({ size }) => size
  ? `${(size * 101) / MAX_COLUMNS}%`
  : 'unset'

export const TableCell = styled.td`
  padding: 0 25px;
  width: ${getColumnSize};
  border-bottom: 1px solid ${getColor('slate.300')};

  && {
    font-size: 13px;
    font-family:${getFont('roboto')}
  }

  &:first-child{
    border-left: 1px solid ${getColor('slate.300')};
  }

  &:last-child{
    border-right: 1px solid ${getColor('slate.300')};
  }
`
