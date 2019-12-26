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
  padding-left:50px;
  z-index:${props => props.z + 1};
  display:flex;
  align-items:center;
  min-width:calc(100% + 50px);
  max-width:calc(100% + 50px);
  transform:translateX(50px);

  ${mediaQueryUpTo('medium',
    `
      padding-left:20px;
      min-width:calc(100% + 30px);
      max-width:calc(100% + 30px);
    `
  )}
`

export const Container = styled.div`
  transform: translateX(-30px);
  padding-left: 30px;
  z-index: ${props => props.z};
  cursor: pointer;
  grid-column: span 2;
  display: grid;
  grid-template-columns: 1fr 110px;
  z-index: ${props => props.z};
  position: relative;
  justify-items: end;
  position: relative;
  align-items: center;
  background-color: ${props => props.last
    ? getColor('background')
    : getColor('white')};
  &:hover{
    p{
    border:1px solid ${getColor('stroke')};
    background-color: ${getColor('background')};
    }
  }
  &:before{
    content: ' ';
    width: calc(100% + 30px);
    height: 2px;
    z-index: 20;
    position: absolute;
    bottom: -1px;
    left: -28px;
    background: ${getColor('background')};
    display: ${props => props.last ? 'block' : 'none'}
  }
  &:after{
    content: '';
    z-index: -5;
    position: absolute;
    right: -40px;
    height: 74.25px;
    width: 74.25px;
    transform-origin: 50% 50%;
    transform: rotate(45deg);
    border-radius: 0px 25px 0px 0px ;
    border: 1px solid ${getColor('stroke')};
    border-bottom: 0px;
    border-left: 0px;
    background-color: ${props => props.last
    ? getColor('background')
    : getColor('white')};
  }
`

export const Text = styled(CoreText)`
  padding: 0px 10px;
  border-radius: 10px;
  height: 27px;
  


  &&{
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-weight: bold;
    font-size: 16px;
    color: #2E374E;
  }
`
