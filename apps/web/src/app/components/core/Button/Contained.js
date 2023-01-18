import styled from 'styled-components'

import { getPropsBackground, getPropsColor, getColor } from 'src/helpers/theme'

import BaseButton from './BaseButton'

const Button = styled(BaseButton)`
  background: ${getPropsBackground('primary')};
  color: ${getPropsColor('background')};

  &:hover, &:focus {
    background: ${props => !props.withoutHover && getColor('secondary')};
  }

  &:disabled {
    background: ${getColor('secondaryVariant')};
  }
`

export default Button
