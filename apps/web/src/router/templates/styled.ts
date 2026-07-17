import styled from 'styled-components'

import { sidebarWidthCSSValue } from '../../constants/sidebar'
import { getColor } from '../../helpers/theme'

export const GridPrivatePages = styled.div<{
  $hasAppTopBar?: boolean
  $isResizing?: boolean
  $showSidebar?: boolean
  $sidebarWidth?: number
}>`
  --sidebar-width: ${({ $sidebarWidth }) =>
    sidebarWidthCSSValue($sidebarWidth ?? 0)};
  display: grid;
  grid-template-columns: ${({ $showSidebar }) =>
    $showSidebar ? 'var(--sidebar-width) minmax(0, 1fr)' : 'minmax(0, 1fr)'};
  transition: ${({ $isResizing }) =>
    $isResizing ? 'none' : 'grid-template-columns 200ms ease'};
  grid-template-rows: ${({ $hasAppTopBar }) =>
    $hasAppTopBar ? 'auto auto 1fr auto' : 'auto 1fr auto'};
  grid-template-areas: ${({ $showSidebar, $hasAppTopBar }) => {
    if ($hasAppTopBar && $showSidebar) {
      return `
    'topbar topbar'
    'sidebar navigation'
    'sidebar main'
    'sidebar footer'`
    }
    if ($hasAppTopBar && !$showSidebar) {
      return `
    'topbar'
    'navigation'
    'main'
    'footer'`
    }
    if ($showSidebar) {
      return `
    'sidebar navigation'
    'sidebar main'
    'sidebar footer'`
    }
    return `
    'navigation'
    'main'
    'footer'`
  }};
  width: 100%;
  max-width: 100vw;
  height: 100vh;
  overflow-x: clip;
  box-sizing: border-box;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const AppTopBar = styled.div`
  grid-area: topbar;
  display: flex;
  align-items: stretch;
  width: 100%;
  min-width: 0;
  height: 65px;
  min-height: 65px;
  position: relative;
  z-index: 22;
  overflow: visible;
  box-sizing: border-box;
`

export const AppTopBarBrandSlot = styled.div<{
  $collapsed?: boolean
  $isResizing?: boolean
  $sidebarWidth: number
}>`
  flex-shrink: 0;
  width: ${({ $sidebarWidth }) => sidebarWidthCSSValue($sidebarWidth)};
  display: flex;
  align-items: stretch;
  justify-content: flex-start;
  padding: 0;
  background: transparent;
  overflow: visible;
  box-sizing: border-box;
  position: relative;
  transition: ${({ $isResizing }) =>
    $isResizing ? 'none' : 'width 200ms ease'};

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background-color: ${getColor('slate.300')};
    z-index: 31;
    pointer-events: none;
  }

  & > * {
    display: flex;
    width: 100%;
    min-width: ${({ $collapsed }) => ($collapsed ? 'auto' : '0')};
    height: 100%;
    overflow: visible;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const AppTopBarNavSlot = styled.div<{ $backgroundColor?: string }>`
  flex: 1;
  min-width: 0;
  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  padding-right: 30px;
  background-color: ${({ $backgroundColor }) =>
    $backgroundColor ?? 'transparent'};
  transition: background-color 300ms ease;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background-color: ${getColor('slate.300')};
    z-index: 31;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const Nav = styled.nav`
  grid-area: navigation;
  background: ${getColor('white')};
  position: relative;
  z-index: 21;
  min-width: 0;
  max-width: 100%;
  overflow: visible;
`

export const NavContent = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
`

export const PageContainer = styled.main`
  grid-area: main;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  overflow: hidden auto;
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
  position: sticky;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 42px;
  min-width: 0;
  max-width: 100%;
  border-top: 1px solid ${getColor('slate.300')};
  box-sizing: border-box;
`

export const Img = styled.img`
  height: 16px;
`

export const AvatarContainer = styled.div`
  display: none;

  @media (min-width: 600px) {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    margin-left: auto;
    z-index: 23;
  }
`

export const BreadCrumbsSlot = styled.div`
  flex: 1;
  min-width: 0;
`
