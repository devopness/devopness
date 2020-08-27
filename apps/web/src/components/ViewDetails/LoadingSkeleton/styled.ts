import styled from 'styled-components'

import { getColor } from '../../../app/helpers/theme'

export interface LoadingSkeleton {
  percent?: number;
  small?: boolean;
}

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

export const Row = styled.div`
  display: flex;
  align-items: center;
  min-height: 42px;
`

export const LineLoadingSkeleton = styled.div<LoadingSkeleton>`
  width: ${props => props.percent}%;
  height: ${props => props.small ? 12 : 20}px;
  background: ${getColor('loadingSkeleton')};
  border-radius: 2px;
  margin-top: ${props => props.small ? '5px' : '20px'};
`
