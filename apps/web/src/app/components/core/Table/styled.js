import styled, { css } from 'styled-components'
import { getColor, getFont, getOpacity } from 'app/helpers/theme'

const borderStyles = css`
  border-top: 1px solid ${props => getColor(props.highlight ? 'primary' : 'stroke')};
  border-bottom: 1px solid ${getColor('stroke')};
`

export const Table = styled.table`
  width: 100%;
  border-spacing: 0;
  font-family: ${getFont('robotoDefault')};
  font-size: .8em;
  color: ${getColor('secondary')};
  border-collapse: collapse;
`

export const TableRow = styled.tr`
  height: 3.5em;
  ${borderStyles}
  background-color: ${props => getColor(props.highlight ? 'primary' : 'unset')};

  &:hover, &:focus {
    background-color: ${props => getColor(props.highlight ? 'primary' : 'background')};
  }

  &:last-child {
    border-bottom: unset;
  }

`

export const TableHeaderRow = styled(TableRow)`
  background-color: ${props => getOpacity(getColor(props.highlight ? 'primary' : 'background'), 0.8)};
  border-bottom: ${props => getColor(props.highlight && 'unset')};
  color: ${props => getColor(props.highlight && 'white')};
  height: ${props => props.bigHeader && '5em'};
  border-top: unset;
  text-transform: uppercase;

  ${borderStyles}
`

export const TableHeaderCell = styled.td`
  vertical-align: bottom;
  padding: 10px 20px;

  &:last-child {
    text-align: ${props => props.lastOnRight && 'end'};
  }
`
