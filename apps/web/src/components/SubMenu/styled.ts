import styled from 'styled-components'

import { getColor } from '../../helpers/theme'

interface TooltipButtonWrapperProps {
  cursor: 'not-allowed' | 'auto'
  padding: string
}

export const Container = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  grid-template-areas: 'navigate buttons';
  align-items: center;
  width: 100%;
  height: 42px;
  top: 107px;
  background-color: ${getColor('tailwind.white')};
  border-bottom: 1px solid ${getColor('tailwind.gray.250')};
  padding: 0 30px;
  box-sizing: border-box;
  position: sticky;
  z-index: 998;
`

export const NavigateWrapper = styled.div`
  grid-area: navigate;
  display: flex;
`

export const ButtonsWrapper = styled.div`
  grid-area: buttons;

  display: flex;
  justify-content: flex-end;
  align-items: center;
`

export const TooltipButtonWrapper = styled.div<TooltipButtonWrapperProps>`
  cursor: ${({ cursor }) => cursor};
  padding: ${({ padding }) => padding};
`

export const HelpButtonWrapper = styled.div`
  padding-left: 0.9375rem; /* 0.9375rem => 15px */
`
