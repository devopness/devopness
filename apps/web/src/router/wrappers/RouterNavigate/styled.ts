import styled from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'

export const Nav = styled.div`
  position: sticky;
  top: 0px;
  z-index: 999;
  background: ${getColor('white')};
`

export const ContentAvatar = styled.div`
  position: absolute;
  top: 20px;
  right: 30px;
  height: 23px;
  width: 23px;
  border-radius: 50%;
  cursor: pointer;
  background-color: ${getColor('gray35')};
  color: #fff;
  border: none;
  z-index: 999;
  transition: filter 0.3s;

  &:hover {
    background-color: ${getColor('tailwind.blue.800')};
    filter: brightness(70%);
  }
`

export const InitialLetter = styled.span`
  text-align: center;
  line-height: 2;
  width: 100%;
  height: 100%;
  font-family: ${getFont('robotoDefault')};
  font-size: 12px;
  text-transform: uppercase;
  color: #fff;
`

export const PageContainer = styled.div`
  position: relative;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
`
