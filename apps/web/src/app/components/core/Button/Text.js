import styled from 'styled-components'

import { getPropsColor } from 'src/helpers/theme'

import BaseButton from './BaseButton'

const Button = styled(BaseButton)`
  color: ${getPropsColor()};
  border: none;
  padding: 10px 0;
  background-color: unset;
`

export default Button
