import { Dropdown } from '@devopness/ui-react'
import styled from 'styled-components'

import { getColor, getFont } from '../../helpers/theme'

interface WrapperDivProps {
  cursor: 'not-allowed' | 'auto'
  $padding?: string
}

export const Container = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  grid-template-areas: 'navigate buttons';
  align-items: center;
  justify-content: space-between;
  width: 100vw;
  min-height: 42px;
  padding: 0 30px;
  box-sizing: border-box;

  @media (max-width: 640px) {
    display: flex;
    padding: 0 16px;
    overflow-x: auto;
    white-space: nowrap;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`

export const NavigateWrapper = styled.div`
  display: flex;
  flex-shrink: 0;
  min-width: 0;
`

export const ButtonsWrapperDesktop = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  min-width: 0;
  gap: 8px;

  @media (max-width: 640px) {
    display: none;
  }
`

export const ButtonsWrapperMobile = styled.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    justify-content: flex-end;
  }
`

export const PopoverContainerMobile = styled.div`
  display: flex;
  align-items: start;
  padding: 16px;
  gap: 8px;
  flex-direction: column;
`

export const WrapperDiv = styled.div<WrapperDivProps>`
  cursor: ${({ cursor }) => cursor};
  padding: ${({ $padding }) => $padding};
`

export const HelpButtonWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`

export const Text = styled.p`
  color: ${getColor('blue.800')};
  font-family: ${getFont('roboto')};
  font-weight: bold;
  font-size: 14px;
  line-height: normal;
  cursor: pointer;
`

export const ContainerIcon = styled.div`
  display: block;
  margin-right: 12px;

  @media (min-width: 600px) {
    display: none;
  }
`

export const DropdownSubmenuActions = styled(Dropdown)`
  div#dropdown_submenu_actions {
    width: 300px;
  }
`
