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
  height: 100%;

  /**
   * These divs are added by the router to allow Route elements to be focusable
   * Applying "height: 100%" here enables the Page Container's height to be used
   * by the Route page components
   *
   * @see {@link https://reach.tech/router/accessibility}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex tabindex}
   */
  & > div[tabindex='-1'] {
    height: 100%;
  }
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
