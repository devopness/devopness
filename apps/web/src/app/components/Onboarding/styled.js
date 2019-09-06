import Joyride from 'react-joyride'
import styled from 'styled-components'

import { getColor, getFont } from 'app/helpers/theme'

export const Container = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background-color: ${getColor('primary')};
  opacity: .5;
  z-index: 1;
`

export const MessageCard = styled.div`
  background-color: ${getColor('alert')};
  font-family: ${getFont()};
  position: absolute;
  border-radius: 20px;
  padding: 20px;
`

export const Manager = styled(Joyride)`
`
