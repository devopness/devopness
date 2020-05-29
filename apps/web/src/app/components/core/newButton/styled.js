import styled from 'styled-components'

import { getPropsColor } from 'app/helpers/theme'

export const BaseButton = styled.button`
  display: flex;
  align-items: center;
  outline: none;
  cursor: pointer;
  padding: ${props => props.small || props.type === 'borderless' ? '5px 15px' : '8px 22px'};
  margin: 0 15px;
  z-index: 5;
  border-radius: 25px;
  font-family: 'Roboto', sans-serif;
  text-transform: uppercase;
  height: ${props => props.btnfooter ? '34px' : 'auto'};
  font-size: ${props => props.small ? 13 : 18}px;
  font-weight: ${props => props.small ? 400 : 500};
  border-style: ${props => props.type === 'borderless' ? 'none' : 'solid'};
  border-width: ${props => props.small ? 1 : 2}px;
  border-color: ${props => props.type === 'outlined' ? '#dfe6ff' : getPropsColor(props.color)};
  color: ${props => props.type ? getPropsColor(props.color) : 'white'};
  background-color: ${props => props.type ? props.type === 'borderless' ? 'transparent' : 'white' : getPropsColor(props.color)};
  transition: filter 0.3s;

  &:hover:enabled {
    filter: brightness(75%);
  }

  &:disabled {
    opacity: 0.5;
    cursor: initial;
  }
`
