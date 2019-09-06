import styled from 'styled-components'
import Joyride from 'react-joyride'
import CoreButton from 'app/components/core/Button'

import { getColor, getFont } from 'app/helpers/theme'

export const Button = styled(CoreButton)`
float: right;
min-width: unset;
`

export const MessageCard = styled.div`
  background-color: ${getColor('alert')};
  font-family: ${getFont()};
  /* position: absolute; */
  border-radius: 20px;
  padding: 10px;
  font-weight: 500;

  p {
    margin: 0;
  }
`

export const Manager = styled(Joyride)`
`
