import styled from 'styled-components'

import { getColor } from '../../../app/helpers/theme'

interface StyledProps {
  spaceTop?: boolean
}

export const ContentImage = styled.div<StyledProps>`
  display: flex;
  justify-content: center;
  width: 100%;
  border-bottom: 1px solid ${getColor('gray20')};
  padding-top: ${(props) => props?.spaceTop ? 5 : 0}px;
`

export const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  max-height: 100%;
`
