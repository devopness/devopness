import styled from 'styled-components'

import { getColor, getFont } from '../../../app/helpers/theme'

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
  border-radius:50%;
  border: 1px solid ${getColor('avatarStroke')};
  cursor: pointer;
  background-color: #fdba62;
  z-index: 999;
  :hover {
    background-color: black;
    border: 1px solid black
    span {
      color: #FFF;
    }
  }
`

export const InitialLetter = styled.span`
  text-align: center;
  line-height: 2;
  width: 100%;
  height: 100%;
  font-family: ${getFont()};
  font-size: 12px;
  text-transform: uppercase;
  color: #323a51;
`

export const PageContainer = styled.div`
  position: relative;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
`
