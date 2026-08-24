import { getColor, getFont } from '@devopness/ui-react'
import styled from 'styled-components'

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const Description = styled.span`
  color: ${getColor('gray.800')};
  font-family: ${getFont('roboto')};
  font-size: 13px;
  line-height: 1.5;
`

export const Error = styled.span`
  color: ${getColor('red.500')};
  font-family: ${getFont('roboto')};
  font-size: 13px;
  line-height: 1.5;
`
