import styled from 'styled-components'

import { getFont, getColor } from 'app/helpers/theme'

export const CodeDiv = styled.div`
  font-family: ${getFont()};
  background-color:  ${getColor('inputFontColor')};
  word-wrap: break-word;
`
