import styled from 'styled-components'
import { getColor } from '../../helpers/theme'

export const GridPrivatePages = styled.div`
  display: grid;
  grid-template-columns: auto;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    'navigation'
    'main'
    'footer';
  height: 100vh;
`

export const Nav = styled.nav`
  grid-area: navigation;
  position: sticky;
  top: 0px;
  z-index: 999;
  background: ${getColor('white')};
  height: 109px;
`

export const PageContainer = styled.main`
  grid-area: main;
  position: relative;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
`

export const Footer = styled.footer`
  grid-area: footer;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 42px;
  border-top: 1px solid ${getColor('slate.300')};
  box-sizing: border-box;
`

export const Img = styled.img`
  height: 16px;
`
