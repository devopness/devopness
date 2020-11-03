import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'
import currentRoute from 'app/helpers/currentRoute'

export const Container = styled.div`
  cursor: pointer;
  display: grid;
  grid-template-columns: 60px 40px;
  position: relative;
  align-items: center;
  background-color: ${getColor('white')};
  transition: background-color 0.3s;

  &:hover{
    background-color: ${getColor('background')};

      &:after{
        background-color: ${getColor('background')};
      }
  }

  &:before{
    content: ' ';
    width: 100%;
    height: 1px;
    position: absolute;
    bottom: -1px;
    background: ${props => props.stroke ? props.stroke : currentRoute().stroke};
    display: block;
  }

  &:after{
    z-index: ${props => props.z + 1};
    content: '';
    position: absolute;
    right: -25px;
    height: 44px;
    width: 44px;
    transform-origin: 50% 50%;
    transform: rotate(45deg);
    border-radius: 0px 16px 0px 0px ;
    border: 1px solid ${getColor('stroke')};
    border-bottom: 0px;
    border-left: 0px;
    background-color: ${getColor('white')};
    transition: background-color 0.3s;
  }
`

export const NodeContent = styled.div`
  z-index: ${props => props.z + 5};
  display: flex;
  align-items: center;
  width: max-content;
  transform: translateX(42px);
  padding-right: 30px;
  padding-left: 20px;
  width: 100%;
  height: 60px;
`
