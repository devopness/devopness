
import styled from 'styled-components'

import { getPropsColor, getPropsBackground } from 'app/helpers/theme'

import BaseButton from './BaseButton'

const Button = styled(BaseButton)`
  /* Adapt the colors based on primary prop */
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0px;
  color: ${getPropsColor('secondary')};
  background-color: ${getPropsBackground('white')};
  text-transform: uppercase;
  &&&{
    min-width: 0px;
    width: fit-content;
    padding:0px;
  }

  &:hover {
    color: ${getPropsBackground('primary')};
    svg{
      color: ${getPropsBackground('primary')};
      fill: ${getPropsBackground('primary')};
      path{
        color: ${getPropsBackground('primary')};
        fill: ${getPropsBackground('primary')};
      }
    }
  }
   & > * {
    margin: 0 10px;
  }
`

export default Button
