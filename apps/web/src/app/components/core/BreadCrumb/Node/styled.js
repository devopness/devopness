import styled from 'styled-components'

import CoreText from 'app/components/core/Text'
import { getColor } from 'app/helpers/theme'
import currentRoute from 'app/helpers/currentRoute'

export const IconContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${props => !props.last ? getColor('stroke') : props.stroke ? props.stroke : currentRoute().stroke};
  width: 36px;
  height: 36px;
  border: 1px solid ${getColor('stroke')};
  border-radius: 10px;
`

export const LogoContainer = styled.div`
  padding-right: 10px;
`

export const NodeContent = styled.div`
  z-index: ${props => props.zIndex + 5};
  display: flex;
  align-items: center;
  width: max-content;
`

export const Container = styled.div`
  cursor: pointer;
  display: grid;
  grid-template-columns: 1fr 40px;
  position: relative;
  justify-items: end;
  align-items: center;
  background-color: white;
  transition: background-color 0.3s;

  @media screen and (min--moz-device-pixel-ratio:0) {
    margin-left: -29px;

    &:first-child {
      padding-left: 30px;
    }
  }

  > div {
    &:first-child{
      padding-left: 60px;
    }
  }

  &:first-child{
    div {
      padding-left: 30px;
    }
  }

  &:hover {
    background-color: ${getColor('background')};

      &:after {
        background-color: ${getColor('background')};
      }
  }

  &:before {
    content: ' ';
    width: 100%;
    height: 1px;
    position: absolute;
    bottom: -1px;
    z-index: ${props => props.zIndex + 2};
    background-color: ${props => props.last ? 'white' : props.stroke ? props.stroke : currentRoute().stroke};

    @media screen and (min--moz-device-pixel-ratio:0) {
      left: -2px;
      padding: 0 1px;
    }
  }

  &:after {
    z-index: ${props => props.zIndex + 1};
    content: '';
    position: absolute;
    right: -23px;
    height: 44px;
    width: 44px;
    transform-origin: 50% 50%;
    transform: rotate(45deg);
    border-radius: 0px 10px 0px 0px ;
    border: 1px solid ${getColor('stroke')};
    border-bottom: 0px;
    border-left: 0px;
    background-color: white;
    transition: background-color 0.3s;
  }
`

export const Text = styled(CoreText)`
  && {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-weight: bold;
    font-size: 14px;
    color: #2E374E;
  }
`
