import styled from 'styled-components'
import { getColor, getFont } from 'app/helpers/theme'

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-column-gap: 2em;
  grid-row-gap: 42px;

  margin-top: 42px;
  margin-bottom: 42px;
`

export const Card = styled.div`
  grid-column: 4 / 10;

  min-width: auto;
  min-height: 0px;
  border-bottom: 1px solid ${getColor('stroke')};
`

export const CategoryTitle = styled.h2`
  word-break: break-all;
  width: relative;
  font-family: ${getFont('robotoMontserrat')};
  font-size: 18px;
  font-weight: 600;
  color: ${getColor('viewDetailsSecondary')};
`

export const Row = styled.div`
  display: flex;
  align-items: center;
  min-height: 42px;
`

export const Paragraph = styled.p`
  display: flex;

  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
`

export const ItemLabel = styled.label`
  white-space: nowrap;
  color: ${getColor('viewDetailsText')};
`

export const ItemText = styled.span`
  word-break: break-all;
  font-size: 13px;
  margin-left: 5px;
  color: ${({ ligthColor }) => ligthColor ? getColor('viewDetailsText') : getColor('viewDetailsSecondary')};
`

export const ItemUrl = styled.a.attrs({ target: '_blank' })`
  word-break: break-all;
  color: ${getColor('primary')};
  margin-left: 5px;
  text-decoration: none;
`

export const LineLoadingSkeleton = styled.div`
  width: ${props => props.percent}%;
  height: ${props => props.small ? 12 : 20}px;
  background: ${getColor('loadingSkeleton')};
  border-radius: 2px;
  margin-top: ${props => props.small ? '5px' : '20px'};
`
