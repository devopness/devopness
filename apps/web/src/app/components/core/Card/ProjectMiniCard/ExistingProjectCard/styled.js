import styled from 'styled-components'

import Button from 'app/components/core/Button'
import Text from 'app/components/core/Text'

import { getColor } from 'app/helpers/theme'

export const TitleContainer = styled.div`
  max-width:100%;
`
export const Link = styled.div`
  cursor: pointer;
`

export const Bottom = styled.div`
  text-align: end;
  display: grid;
  justify-content:space-around;
  grid-template-columns:50px calc(100% - 50px);
  border-top:1px solid ${getColor('stroke')};
  padding:15px;
  min-width:0px;
  max-width:100%;
`

export const ImageContainer = styled.div`
  padding:15px;
  display: flex;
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
  position: absolute;
  display:flex;
  justify-content:center;
  align-items: center;
  width:100%;
  height:100%;
`

export const HoverButton = styled(Button)`
  display: none;
  background-color:#0000;
  color:${getColor('white')};
  border-color:${getColor('white')};
  min-height: minmax(30px, 60px);
  height: fit-content;
  width: calc(100% - 60px);
  transform:translateY(-2em);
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

export const IconEditProject = styled.img`
  height:12px;
  width:12px;
`
