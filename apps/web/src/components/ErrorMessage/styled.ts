import styled from 'styled-components'

import { getColor } from 'src/helpers/theme'
import { ReactNode } from 'react'

interface PropsStyled {
  children: ReactNode[]
}

export const ErrorMessage = styled.span<PropsStyled>`
  font-size: 0.8em;
  font-weight: 400;
  margin-top: 5px;
  color: ${getColor('error')};
  width: 100%;
  display: ${({ children }) =>
    children && children.length ? 'inline-block' : 'none'};
  text-align: right;
`
