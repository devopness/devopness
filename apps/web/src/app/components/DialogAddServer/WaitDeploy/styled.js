import styled from 'styled-components'
import { Step as CoreStep } from '../styled'

import { getFont, getColor } from 'app/helpers/theme'

export const Step = styled(CoreStep)`
padding-bottom: 20px;
`

export const CodeDiv = styled.div`
  font-family: ${getFont()};
  background-color:  ${getColor('inputFontColor')};
  word-wrap: break-word;
  margin-top: 60px;
`
