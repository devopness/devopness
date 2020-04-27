import styled from 'styled-components'

import { getColor, getFont } from 'app/helpers/theme'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`

export const PageContainer = styled.div`
  position:relative;
  border:5px dotted red;
  width:100%;
  height:100vh;
  box-sizing:border-box;
`
export const GridContainer = styled.div`
  flex: 1;
  background: ${getColor('white')};
`
export const Header = styled.div`
  border:10px dotted blue;
  position: sticky;
  top: 0px;
  z-index: 999;
  background: ${getColor('white')};
`
export const MenuViewContainer = styled.div`
  display:flex ;
  flex-direction:column;
`
export const NavbarGrid = styled.div`
  align-items: center;
  border-bottom: 1px solid ${getColor('stroke')};
  padding: 0 2em;
  background-color: ${getColor('primary')};
`

export const Avatar = styled.div`
  display:flex;
  z-index: 2;
  align-items: center;
  justify-content: center;
  border-radius:50%;
  height:23px;
  width:23px;
  border: 1px solid ${getColor('avatarStroke')};
  background-color: #fdba62;
  font-family:${getFont()};
  color: #323a51;
  font-size:12px;
  text-transform:uppercase;
  cursor: pointer;
  
  :hover {
    background-color: black;
    color: white;
    border: 1px solid black
  }
`
export const Initials = styled.p`
  margin:0px;
`
