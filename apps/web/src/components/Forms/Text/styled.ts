import styled from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'

export const Wrapper = styled.div`
  width: 100%;
`

export const Line = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: 1px;
  background-color: #dde4fd;
`

export const Title = styled.h1`
  width: 100%;
  color: ${getColor('blue.950')};
  font-family: ${getFont('montserrat')};
  font-size: 24px;
  font-weight: 600;
`
type ParagraphProps = {
  color?: string
  children: React.ReactNode
}

export const Paragraph = styled.p<ParagraphProps>`
  width: 100%;
  color: ${({ color }) => color || getColor('gray.800')};
  font-family: ${getFont('roboto')};
  font-size: 13px;
  line-height: 1.5;

  a {
    color: ${getColor('purple.800')};
  }
`
