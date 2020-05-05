import styled, { css } from 'styled-components'
import { getColor, getFont, getOpacity } from 'app/helpers/theme'

const borderStyles = css`
  border-top: 1px solid ${props => getColor(props.highlight ? 'primary' : 'stroke')};
  border-bottom: 1px solid ${getColor('stroke')};
`

export const Table = styled.table`
  width: 100%;
  border-spacing: 0;
  &&& {
    font-family: ${getFont('robotoDefault')};
    color: ${getColor('secondary')};
  }

`

export const TableRow = styled.tr`
  height: 42px;
  ${borderStyles}
  background-color: ${props => getColor(props.highlight
    ? props.highLightColor || 'primary'
    : 'unset')};

  &:hover, &:focus {
    background-color: ${props => getColor(props.highlight ? 'primary' : 'background')};
  }
`

export const TableHeaderRow = styled(TableRow)`
  background-color: ${props => getOpacity(getColor(props.highlight ? 'primary' : 'background'), 0.8)};
  border-bottom: ${props => getColor(props.highlight && 'unset')};
  color: ${props => getColor(props.highlight && 'white')};
  max-height: 63px;
  border-top: unset;
  text-transform: uppercase;
  ${borderStyles}
`

export const TableHeaderCell = styled.td`
  vertical-align: bottom;
  border-top: 1px solid ${getColor('stroke')};
  padding:25px;
  background-color:${props => getColor(props.headerColor)};

    &:first-child{
    text-align: left;
    border-left: 1px solid ${props => props.headerColor
    ? getColor(props.headerColor)
    : getColor('stroke')};
    border-radius: 10px 0px 0px  0px;
  }
  &:last-child{
    border-right: 1px solid ${props => props.headerColor
    ? getColor(props.headerColor)
    : getColor('stroke')};
    border-radius: 0px 10px 0px  0px;
  } 
  
  &&& {  
    height: 63px;
    max-height: 63px;
    box-sizing:border-box;
    font-size: 12px;
  }
`
