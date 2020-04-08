import styled from 'styled-components'

import Button from 'app/components/core/Button'
import Text from 'app/components/core/Text'

import { getColor, getOpacity } from 'app/helpers/theme'

export const Container = styled.div`
  grid-template-rows:1fr min-content;
  height: 252px;
  width: 100%;
  display:grid;
  padding: 0px;
  position:relative;
`
export const TitleContainer = styled.div`
  max-width:100%;
`
export const Link = styled.div`
  cursor: pointer;
  border-radius: 20px 20px;

`

export const Bottom = styled.div`
  display: grid;
  border-top:1px solid ${getColor('stroke')};
  padding:15px;
  min-width:0px;
  max-width:100%;
`

export const ImageContainer = styled.div`
  padding:15px;
  display: flex;
  position:relative;
  justify-content: center;
  background: ${(props) => props.backgroundImage
    ? `url(${props.backgroundImage})`
    : props.backgroundColor};   
  border-radius: 10px 10px 0px 0px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
`
export const ButtonContainer = styled.div`
  background-color: ${getOpacity('#2e364e', 0.8)};
  display:flex;
  border-radius: 10px 10px 0px 0px ;
  justify-content:center;
  align-items: center;
  width:100%;
  height:100%;
  position:absolute;
  top:0px;
`

export const HoverButton = styled(Button)`
  background-color:#0000;
  color:${getColor('white')};
  border-color:${getColor('white')};
  min-height: minmax(30px, 60px);
  height: fit-content;
  width: calc(100% - 60px);
  padding:10px 15px;

`

export const Title = styled(Text)`
  &&{
    font-weight: bold;
    font-size: 16px;
    color: #2E374E;
    text-transform: uppercase;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

`

export const InitialLetter = styled(Text)`
  &&{
    text-transform: uppercase;
    font-weight: bold;
    font-size: 98px;
    color: #2E374E;
  }
`
