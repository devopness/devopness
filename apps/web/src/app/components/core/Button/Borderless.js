
import styled from 'styled-components'

import { getPropsColor, getPropsBackground } from 'app/helpers/theme'

import BaseButton from './BaseButton'

const Button = styled(BaseButton)`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: transparent;
  padding: 0;
  color: ${getPropsColor('secondary')};
  
  svg {
    margin-right: 10px;
  }

  &:hover {
    color: ${getPropsBackground('primary')};

    svg {
      color: ${getPropsBackground('primary')};
      fill: ${getPropsBackground('primary')};

      path {
        color: ${getPropsBackground('primary')};
        fill: ${getPropsBackground('primary')};
      }
    }
  }
`

export default Button
