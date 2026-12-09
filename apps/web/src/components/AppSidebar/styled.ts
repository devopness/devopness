import styled from 'styled-components'

import {
  SIDEBAR_COLLAPSED_ICON_INSET_PX,
  SIDEBAR_COLLAPSED_SIDE_PADDING_PX,
  sidebarWidthCSSValue,
} from '../../constants/sidebar'
import { getColor, getFont } from '../../helpers/theme'

export const SidebarArea = styled.aside<{
  $collapsed: boolean
  $isResizing?: boolean
  $sidebarWidth: number
}>`
  grid-area: sidebar;
  width: 100%;
  min-width: 0;
  max-width: ${({ $sidebarWidth }) => sidebarWidthCSSValue($sidebarWidth)};
  height: 100vh;
  max-height: 100vh;
  align-self: start;
  position: sticky;
  top: 0;
  z-index: 20;
  transition: ${({ $isResizing }) =>
    $isResizing ? 'none' : 'max-width 200ms ease'};
  background: ${getColor('white')};
  color: ${getColor('blue.800')};
  border-right: 1px solid ${getColor('slate.300')};
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  overflow: hidden;
  font-family: ${getFont('roboto')};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const SidebarBrandRow = styled.div<{ $collapsed?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) =>
    $collapsed ? 'center' : 'flex-start'};
  padding: 0 ${({ $collapsed }) => ($collapsed ? '8px' : '12px')};
  border-bottom: 1px solid ${getColor('slate.300')};
  height: 65px;
  min-height: 65px;
  flex-shrink: 0;
  box-sizing: border-box;
`

export const SidebarBrandButton = styled.button<{ $collapsed?: boolean }>`
  display: inline-flex;
  align-items: center;
  flex: ${({ $collapsed }) => ($collapsed ? '0 0 auto' : '0 0 auto')};
  min-width: 0;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 4px;

  &:hover {
    opacity: 0.85;
  }

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }
`

export const SidebarBrandWordmark = styled.img`
  display: block;
  width: 130px;
  height: 21px;
  flex-shrink: 0;
  object-fit: contain;
  object-position: left center;
`

/** Wordmark inside the breadcrumb-style brand crumb (matches CrumbImage spacing). */
export const BrandCrumbWordmark = styled.img`
  display: block;
  width: 130px;
  height: 21px;
  flex-shrink: 0;
  margin-left: 30px;
  margin-right: 7px;
  object-fit: contain;
  object-position: left center;
`

/** Symbol inside the breadcrumb-style brand crumb when sidebar is collapsed. */
export const BrandCrumbLogo = styled.img<{ $collapsed?: boolean }>`
  display: block;
  width: 23px;
  height: 21px;
  flex-shrink: 0;
  object-fit: contain;
  margin-left: ${({ $collapsed }) =>
    $collapsed ? `${SIDEBAR_COLLAPSED_ICON_INSET_PX}px` : '0'};
`

export const SidebarBrandLogo = styled.img`
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  display: block;
`

/** Matches SubMenu Container min-height so the switcher lines up with the content submenu row. */
export const SUBMENU_ROW_MIN_HEIGHT = '42px'

export const SidebarOrgSection = styled.div<{
  $collapsed: boolean
  $alignWithSubmenu?: boolean
}>`
  border-bottom: 1px solid ${getColor('slate.300')};
  box-sizing: border-box;
  position: relative;
  z-index: 2;
  background: ${getColor('white')};

  ${({ $alignWithSubmenu, $collapsed }) =>
    $alignWithSubmenu
      ? `
    display: flex;
    align-items: center;
    justify-content: flex-start;
    min-height: ${SUBMENU_ROW_MIN_HEIGHT};
    padding: 0 ${$collapsed ? `${SIDEBAR_COLLAPSED_SIDE_PADDING_PX}px` : '12px'};
    flex-shrink: 0;
    overflow: hidden;

    & > * {
      width: 100%;
      min-width: 0;
    }
  `
      : `
    padding: ${$collapsed ? '12px 8px' : '12px'};
  `}
`

export const SidebarBody = styled.div<{ $collapsed: boolean }>`
  display: flex;
  flex-direction: column;
  flex: 0 0 auto;
  padding: ${({ $collapsed }) =>
    $collapsed ? `10px ${SIDEBAR_COLLAPSED_SIDE_PADDING_PX}px` : '8px 12px'};
  overflow-y: auto;
`

export const SidebarContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`

export const SidebarSectionLabel = styled.span<{ $collapsed: boolean }>`
  display: block;
  flex-shrink: 0;
  font-family: ${getFont('roboto')};
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${getColor('slate.450')};
  margin: 10px 8px 4px;
  padding-left: 0;
  visibility: ${({ $collapsed }) => ($collapsed ? 'hidden' : 'visible')};
  user-select: ${({ $collapsed }) => ($collapsed ? 'none' : 'auto')};
`

export const SidebarDisclosureToggle = styled.button<{
  $collapsed: boolean
}>`
  display: block;
  width: 100%;
  padding: 0;
  margin: 2px 0 0;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
`

export const SidebarRecentSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-top: 2px;
`

export const SidebarRecentHeader = styled.div<{
  $collapsed: boolean
}>`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  margin-bottom: 0;
`

export const SidebarRecentTypeHeader = styled.div<{
  $collapsed: boolean
}>`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 8px;
  width: 100%;
  padding-left: 0;
  box-sizing: border-box;
  margin-left: 0;
`

export const SidebarRecentTypeActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  min-width: 0;
`

export const SidebarRecentItems = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0;
  padding-left: 0;
  box-sizing: border-box;
`

export const SidebarGroupHeader = styled.div<{
  $collapsed: boolean
}>`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  width: 100%;
  padding: 0;
  min-height: 24px;
  box-sizing: border-box;
`

export const SIDEBAR_SCOPE_POPOVER_MIN_WIDTH = '220px'
export const SIDEBAR_SCOPE_POPOVER_MAX_HEIGHT = '320px'

export const SidebarGroupHeaderButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${getColor('purple.400')};
  cursor: pointer;
  flex-shrink: 0;
  margin-left: auto;

  & > svg {
    width: 16px !important;
    height: 16px !important;
    flex-shrink: 0;
    transition:
      opacity 120ms ease,
      color 120ms ease;
    color: inherit;
    opacity: 0.75;
  }

  &:hover {
    color: ${getColor('purple.400')};
  }

  &:hover > svg {
    opacity: 0.85;
  }

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }
`

export const SidebarNavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0;

  & + & {
    margin-top: 6px;
  }

  & > * {
    display: flex;
    width: 100%;
    min-width: 0;
  }
`

export const SidebarNavIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  flex: 0 0 18px;
  line-height: 0;
  flex-shrink: 0;

  svg {
    display: block;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }
`

export const SidebarNavLink = styled.div<{
  $active: boolean
  $collapsed: boolean
  $isAction?: boolean
}>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 32px;
  width: 100%;
  padding: ${({ $collapsed, $isAction }) =>
    $collapsed
      ? `8px 12px 8px ${SIDEBAR_COLLAPSED_SIDE_PADDING_PX}px`
      : $isAction
        ? '8px 12px 8px 20px'
        : '8px 12px'};
  border-radius: 8px;
  background: ${({ $active }) =>
    $active ? getColor('slate.300') : 'transparent'};
  color: ${getColor('blue.800')};
  font-family: ${getFont('roboto')};
  font-size: 14px;
  font-weight: ${({ $active }) => ($active ? 700 : 400)};
  line-height: normal;
  cursor: pointer;
  text-decoration: none;
  box-sizing: border-box;

  &:hover {
    background: ${getColor('slate.300')};
  }

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }

  a {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    color: inherit;
    text-decoration: none;
  }
`

export const SidebarNavContent = styled.span`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
  width: 100%;
  overflow: hidden;
`

export const SidebarNavLeadingSlot = styled.span<{ $collapsed: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  flex: 0 0 18px;
  line-height: 0;
  opacity: ${({ $collapsed }) => ($collapsed ? 1 : 1)};

  svg {
    display: block;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }
`

export const SidebarNavTrailingChevron = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  width: 16px;
  height: 16px;
  flex-shrink: 0;

  svg {
    display: block;
    width: 16px;
    height: 16px;
  }
`

export const SidebarNavFlexLabel = styled.span`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;
  width: 100%;
  overflow: hidden;
`

export const SidebarNavText = styled.span`
  min-width: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const SidebarRecentPlaceList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  flex: 1;
`

export const SidebarRecentPlaceRow = styled.div<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 32px;
  width: 100%;
  padding: 8px 12px;
  border-radius: 8px;
  background: ${({ $active }) => ($active ? getColor('slate.300') : 'transparent')};
  cursor: pointer;
  box-sizing: border-box;

  &:hover {
    background: ${getColor('slate.300')};
  }
`

export const SidebarRecentPlaceLines = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 2px;
`

export const SidebarRecentPlaceIcon = styled.span`
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  color: ${getColor('blue.600')};
`

export const SidebarRecentPlaceLine = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${getFont('roboto')};
  font-size: 14px;
  line-height: normal;
  font-weight: 400;
  color: ${getColor('blue.800')};
`

export const SidebarNavLabel = styled.span<{
  $collapsed: boolean
  $isAction?: boolean
}>`
  display: ${({ $collapsed }) => ($collapsed ? 'none' : 'inline')};
  font-family: ${getFont('roboto')};
  font-size: 14px;
  line-height: normal;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-left: ${({ $isAction }) => ($isAction ? '4px' : '0')};
`

export const OrganizationSwitcherTrigger = styled.button<{
  $collapsed: boolean
}>`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
  min-height: 36px;
  max-height: 36px;
  padding: ${({ $collapsed }) =>
    $collapsed ? `8px 8px 8px 14px` : '8px 12px'};
  justify-content: flex-start;
  box-sizing: border-box;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${getColor('blue.800')};
  font-family: ${getFont('roboto')};
  font-size: 14px;
  font-weight: 400;
  line-height: normal;
  text-align: left;
  cursor: pointer;
  overflow: hidden;

  &:hover {
    background: ${getColor('slate.300')};
  }

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }
`

export const OrganizationSwitcherLabel = styled.span<{
  $collapsed: boolean
}>`
  display: ${({ $collapsed }) => ($collapsed ? 'none' : 'block')};
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${getFont('roboto')};
  font-size: 14px;
  font-weight: 400;
  line-height: normal;
`

export const OrganizationSwitcherChevron = styled.span<{ $collapsed: boolean }>`
  display: ${({ $collapsed }) => ($collapsed ? 'none' : 'inline-flex')};
  flex-shrink: 0;
`

export const SwitcherTooltipTarget = styled.span`
  display: flex;
  width: 100%;
  min-width: 0;
  flex: 1;
`

export const SidebarSwitcherTrigger = OrganizationSwitcherTrigger
export const SidebarSwitcherIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
`
export const SidebarSwitcherChevron = OrganizationSwitcherChevron
export const SidebarSwitcherTooltipTarget = SwitcherTooltipTarget

export const OrganizationSwitcherRoot = styled.div`
  width: 100%;
  min-width: 0;
  align-self: stretch;
  margin-top: 2px;

  /* Dropdown content anchor */
  & > div {
    width: 100%;
    min-width: 0;
    display: flex;
    flex: 1;
  }

  & > div > * {
    width: 100%;
    min-width: 0;
    display: flex;
    flex: 1;
    background: ${getColor('white')};
  }
`

export const MobileMenuButtonWrapper = styled.div`
  display: block;
  position: absolute;
  left: 12px;
  top: 16px;
  z-index: 30;

  @media (min-width: 600px) {
    display: none;
  }
`

export const MobileMenuLogoButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  cursor: pointer;

  img {
    display: block;
    width: 23px;
    height: 21px;
    object-fit: contain;
  }

  &:hover {
    opacity: 0.85;
  }

  &:focus-visible {
    outline: 2px solid ${getColor('blue.500')};
    outline-offset: 2px;
  }
`

export const DrawerSidebarContent = styled.div`
  width: 280px;
  max-width: 85vw;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: ${getColor('white')};
`

export const SidebarResizeHandleButton = styled.button<{
  $isResizing?: boolean
}>`
  position: absolute;
  top: 0;
  right: -4px;
  width: 8px;
  height: 100%;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  cursor: col-resize;
  z-index: 25;
  touch-action: none;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    background: transparent;
    transition: background 150ms ease;
    pointer-events: none;
  }

  &:hover::after {
    background: ${getColor('blue.500')};
  }

  ${({ $isResizing }) =>
    $isResizing &&
    `
    &::after {
      background: ${getColor('blue.500')};
    }
  `}

  &:focus-visible {
    outline: none;

    &::after {
      background: ${getColor('blue.500')};
    }
  }
`
