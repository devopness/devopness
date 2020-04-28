import styled from 'styled-components'

import { getPropsColor } from 'app/helpers/theme'

export const BaseButton = styled.button`
  outline: none;
  cursor: pointer;
  padding: ${props => props.small ? '10px' : '10px 25px'};
  border-radius: 20px;
  font-family: 'Roboto', sans-serif;
  text-transform: uppercase;
  font-size: ${props => props.small ? 12 : 16}px;
  font-weight: 600;
  border-style: ${props => props.type === 'borderless' ? 'none' : 'solid'};
  border-width: ${props => props.small ? 1 : 2}px;
  border-color: ${props => getPropsColor(props.color)};
  color: ${props => props.type ? getPropsColor(props.color) : 'white'};
  background-color: ${props => !props.type ? getPropsColor(props.color) : 'transparent'};
  transition: color 0.3s, border-color 0.3s, background-color 0.3s;

  &:hover:enabled {
    color: ${props => props.type && '#2e364e'};
    border-color: #2e364e;
    background-color: ${props => !props.type && '#2e364e'};
  }

  &:disabled {
    opacity: 0.5;
    cursor: initial;
  }
`
