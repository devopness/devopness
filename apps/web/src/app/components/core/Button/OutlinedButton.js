
import styled from 'styled-components'

import { getColor, getPropsBackground, getOpacity } from 'app/helpers/theme'

import BaseButton from './BaseButton'

const Button = styled(BaseButton)`
  /* Adapt the colors based on primary prop */
  color: ${({ disabled, color = 'primary' }) => disabled ? getColor('stroke') : getColor(color)};
  cursor:${({ disabled }) => disabled && 'default'};
  background: ${getPropsBackground()};

  border: 1px solid ${({ color = 'primary', borderOpacity = 0.40 }) =>
    getOpacity(getColor(color), borderOpacity)};

  &:hover, &:focus {
    border: 2px solid ${props => getColor(props.color)};
  }
`

export default Button
