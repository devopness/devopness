import styled from 'styled-components'

import CoreText from 'app/components/core/Text'
import { getColor, mediaQueryUpTo } from 'app/helpers/theme'

export const IconContainer = styled.div`
  padding-left:10px;
`

export const NodeIcon = styled.div`
  height:36px;
  width:36px;
  min-width:36px;
  border-radius:10px;
  border:1px solid ${getColor('stroke')};
  background-color:white;
  background: ${props => `url(${props.imagePath})`};
  background-position:center;
  background-size:contain;
  background-repeat:no-repeat;
`

export const NodeContent = styled.div`
  z-index: ${props => props.z + 5};
  display:flex;
  align-items:center;
  width:max-content;
  transform:translateX(42px);
  padding-right:30px;

  ${mediaQueryUpTo('medium',
    `
      padding-left:20px;
      min-width:calc(100% + 30px);
      max-width:calc(100% + 30px);
    `
  )}
`

export const Container = styled.div`
  cursor: pointer;
  display: grid;
  grid-template-columns: 1fr 40px;
  position: relative;
  justify-items: end;
  align-items: center;
  background-color: ${getColor('white')};
  &:hover{
    background-color: ${getColor('background')};
      &:after{
        background-color: ${getColor('background')};
      }
  &:before{
    background: ${getColor('background')};
  }
  }
  &:before{
    content: ' ';
    width: 100%;
    height: 2px;
    position: absolute;
    bottom: -1px;
    background: ${getColor('white')} ;
    display: ${props => props.last ? 'block' : 'none'}
  }
  &:after{
    z-index: ${props => props.z + 1};
    content: '';
    position: absolute;
    right: -25px;
    height: 46px;
    width: 46px;
    transform-origin: 50% 50%;
    transform: rotate(45deg);
    border-radius: 0px 16px 0px 0px ;
    border: 1px solid ${getColor('stroke')};
    border-bottom: 0px;
    border-left: 0px;
    background-color: ${getColor('white')};

  }
`

export const Text = styled(CoreText)`
  height: 27px;
  
  &&{
    white-space: nowrap;
    overflow: hidden;
    /* max-width:20ch; */
    text-overflow: ellipsis;
    font-weight: bold;
    font-size: 14px;
    color: #2E374E;
  }
`
