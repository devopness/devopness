import styled from 'styled-components'

import CoreText from 'app/components/core/Text'
import { getColor } from 'app/helpers/theme'

export const IconContainer = styled.div`
  padding-right:10px;
  border:1px solid ${getColor('stroke')};
  padding:7px;
  height:36px;
  width:36px;
  box-sizing:border-box;
  border-radius:10px;
`

export const LogoContainer = styled.div`
  padding-right:10px;
`

export const NodeIcon = styled.div`
  height:100%;
  width:100%;
  border-radius:10px;
  margin-right:10px;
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
`

export const Container = styled.div`
  cursor: pointer;
  display: grid;
  grid-template-columns: 1fr 40px;
  position: relative;
  justify-items: end;
  align-items: center;
  background-color: ${getColor('white')};

  > div{
    &:first-child{
      padding-left:60px;
    }
  }

  &:first-child{
    div{
      padding-left:30px;
    }
  }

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
    left:3px;
    background: ${props => !props.last ? getColor('stroke') : getColor('white')};

    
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
  &&{
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-weight: bold;
    font-size: 14px;
    color: #2E374E;
  }
`
