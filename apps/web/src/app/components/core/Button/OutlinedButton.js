
import styled from 'styled-components'

import { getColor, getPropsBackground, getOpacity } from 'app/helpers/theme'

import BaseButton from './BaseButton'

const Button = styled(BaseButton)`
  /* Adapt the colors based on primary prop */
  color: ${({ color = 'primary' }) => getColor(color)};
  background: ${getPropsBackground()};

  /* border: 2px solid ${getOpacity(props => getColor(props.color), 0.8)}; */
  border: 2px solid ${({ color = 'primary', borderOpacity = 0.40 }) =>
    getOpacity(getColor(color), borderOpacity)};

  &:hover, &:focus {
    border: 2px solid ${props => getColor(props.color)};
  }
`

export default Button
