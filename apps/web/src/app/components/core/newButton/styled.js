import styled from 'styled-components'

import { getPropsColor } from 'app/helpers/theme'

export const BaseButton = styled.button`
  outline: none;
  cursor: pointer;
  padding: 10px 20px;
  border-radius: 20px;
  font-family: 'Montserrat' sans-serif;
  text-transform: uppercase;
  font-size: 16px;
  font-weight: 600;
  border: ${props => props.type === 'borderless' ? 'none' : `2px solid white`};
  border-color: ${props => getPropsColor(props.color)};
  color: ${props => props.type ? getPropsColor(props.color) : 'white'};
  background-color: ${props => !props.type ? getPropsColor(props.color) : 'transparent'};
  transition: filter 0.3s;

  &:hover:enabled {
    filter: brightness(80%);
  }

  &:disabled {
    opacity: 0.5;
    cursor: initial;
  }
`
