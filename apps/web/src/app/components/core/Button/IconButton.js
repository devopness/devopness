
import styled from 'styled-components'

import { getPropsColor, getPropsBackground } from 'app/helpers/theme'

import BaseButton from './BaseButton'

const Button = styled(BaseButton)`
  /* Adapt the colors based on primary prop */
  justify-content: center;
  padding: 0px;
  border-radius: 30px;
  display: flex;
  align-items: center;
  color: ${getPropsColor('secondary')};
  background-color: ${getPropsBackground('white')};
  border: 1px solid ${getPropsBackground('stroke')};
  display: flex;
  text-transform: none;

  &:hover {
    border: 1px solid ${getPropsBackground('primary')};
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
