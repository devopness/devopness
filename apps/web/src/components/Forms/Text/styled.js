import styled from 'styled-components'

import { getColor, getFont } from 'app/helpers/theme'

export const Wrapper = styled.div`
  width: 100%;
  min-height: 126px;
`

export const Line = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: 1px;
  background-color: #DDE4FD;
`

export const Title = styled.h1`
  width: 100%;
  color: ${getColor('secondary')};
  font-family: ${getFont('robotoMontserrat')};
  font-size: 24px;
  font-weight: 600;
`

export const Paragraph = styled.p`
  width: 100%;
  color: ${getColor('gray')};
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
  line-height: 1.5;
`
