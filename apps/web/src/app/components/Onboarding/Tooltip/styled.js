import styled from 'styled-components'
import CoreButton from 'app/components/core/Button'

import { getColor, getFont } from 'app/helpers/theme'

export const Button = styled(CoreButton)`
  float: right;
  min-width: unset;
  margin-top: 10px;
  background-color: ${props => props.variant === 'outlined'
    ? 'transparent'
    : getColor('primary')}
`

export const MessageCard = styled.div`
  background-color: ${getColor('alert')};
  font-family: ${getFont()};
  border-radius: 20px;
  padding: 10px;
  font-weight: 500;

  p {
    margin: 0;
  }
`
