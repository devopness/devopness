import styled from 'styled-components'

import { getColor, getFont } from 'src/helpers/theme'

export const ErrorMessage = styled.span`
  font-family: ${getFont('robotoDefault')};
  font-size: 0.8em;
  font-weight: 400;
  margin-top: 5px;
  color: ${getColor('error')};
  width: 100%;
  display: ${({ children }) => (children ? 'inline-block' : 'none')};
  text-align: right;
`
