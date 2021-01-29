
import styled from 'styled-components'

import { getPropsColor, getPropsBackground } from 'src/helpers/theme'

import BaseButton from './BaseButton'

const Button = styled(BaseButton)`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
  color: ${getPropsColor('secondary')};
  background-color: ${getPropsBackground('white')};
  border: 1px solid ${getPropsBackground('stroke')};
  text-transform: none;

  svg {
    margin-right: 10px;
  }

  &:hover {
    border: 1px solid ${getPropsBackground('primary')};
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
