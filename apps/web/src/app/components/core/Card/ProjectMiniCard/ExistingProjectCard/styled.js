import styled, { css } from 'styled-components'

import Button from 'app/components/core/Button'
import Text from 'app/components/core/Text'

import { getColor, getOpacity, getFont } from 'app/helpers/theme'

export const Container = styled.div`
  background: ${(props) => props.backgroundColor && props.backgroundColor};   
  grid-template-rows:1fr min-content;
  height: 252px;
  width: 100%;
  display:grid;
  padding: 0px;
  position:relative;
  border-radius: 10px;
  box-sizing:border-box;
`

const ButtonContainerWithImage = css`
  height:calc(100% + 30px);
  top:-15px;
`

export const TitleContainer = styled.div`
  max-width:100%;
`
export const Link = styled.div`
  cursor: pointer;
  border-radius: 20px 20px;
  width:100%;
  padding:  0px 30px;
  height:fit-content;
  box-sizing:border-box;

`

export const Bottom = styled.div`
  display: grid;
  border-top:1px solid ${getColor('stroke')};
  min-width:0px;
  max-width:100%;
  padding:15px;
  background-color:${getColor('white')};
  border-radius: 0px 0px 10px 10px ;
  box-sizing:border-box;
`

export const ImageContainer = styled.div`
  padding:15px;
  margin: ${(props) => props.backgroundImage && '15px 0px'};;
  
  display: flex;
  position:relative;
  justify-content: center;
  background: ${(props) => props.backgroundImage && `url(${props.backgroundImage})`};   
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
  position:absolute;
  box-sizing:border-box;
  height:100%;
  top:0;
  ${props => props.backgroundImage && ButtonContainerWithImage}
`

export const HoverButton = styled(Button)`
  background-color:#0000;
  color:${getColor('white')};
  border-color:${getColor('white')};
  height:30px;
  padding:0px;
  width:100%;
  box-sizing:border-box;
  &&& {
    font-family:${getFont('robotoDefault')};
    font-size:11px;

  }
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
