
import styled from 'styled-components'

import { getColor, getPropsBackground, getOpacity } from 'src/helpers/theme'

import BaseButton from './BaseButton'

const handleBorderColor = () =>
  ({ color = 'primary', borderOpacity = 0.40 }) =>
    getOpacity(getColor(color), borderOpacity)

const Button = styled(BaseButton)`
  color: ${({ disabled, color = 'primary' }) => disabled ? getColor('stroke') : getColor(color)};
  background: ${getPropsBackground()};
  border: 1px solid ${handleBorderColor()};
  cursor: ${({ disabled }) => disabled && 'default'};

  &:hover, &:focus {
    border: 1px solid ${props => getColor(props.color)};
  }
`

export default Button
