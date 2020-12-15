import styled from 'styled-components'
import { Link as LinkReachRouter } from '@reach/router'

import {
  getFont,
  getColor,
  getPropsBackground,
  getPropsColor,
} from '../../../app/helpers/theme'

export const MainContainer = styled.div`
  overflow: hidden;

  & h5 {
    @media(max-height: 768px){
      padding: 20px 15%;
    }
  }
`

export const ContainerForm = styled.div`
  display: grid;
  align-items: center;
  height: 100%;
`

export const Link = styled(LinkReachRouter)`
  cursor: pointer;
  color: ${getColor('primary')};
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
  font-weight: bold;
  text-decoration: none;
  letter-spacing: 0;
  padding-bottom: 10px;

  &:hover, &:focus {
    color: ${getColor('gray40')};
  }
`

export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
  align-items: center;
`

export const LeftButton = styled.div`
  grid-column: 1 / 4;
  grid-row: 1 / 2;
`

export const RightButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
`

export const Switch = styled.div`
  background-color: ${getPropsBackground()};
  position: relative;
  max-width: 545px;
  max-height: calc(100vh - 108px);

  & .imageCover {
      width:100%;
      left: 0;
      bottom:0;
      position: absolute;
      max-height: 90%;

    & img {
      max-width: 100%;
    }
  }

  & > .switcher {
      margin: 0 40px;
      padding: 3px;
      display: flex;
      background-color: ${getPropsBackground('stroke')};
      border-radius: 20px;

    span {
      flex-grow: 1;
      margin: 0;
      font-size: .8em;
      padding: 10px;
      color: ${getPropsColor()};
      border-radius: 20px 20px;
      text-transform: uppercase;
      font-family: ${getFont('robotoDefault')};
      cursor: pointer;
    }

    .selected {
      background-color: ${getPropsColor()};
      color: ${getPropsBackground()};
    }
  }
`
