import styled from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'

export const Nav = styled.div`
  position: sticky;
  top: 0px;
  z-index: 999;
  background: ${getColor('white')};
`

export const ContentAvatar = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  height: 32px;
  width: 32px;
  border-radius: 50%;
  cursor: pointer;
  background-color: ${getColor('slate.600')};
  color: #fff;
  border: none;
  transition: filter 0.15s ease;

  &:hover {
    filter: brightness(85%);
  }
`

export const InitialLetter = styled.span`
  font-family: ${getFont('roboto')};
  font-size: 16px;
  text-transform: uppercase;
  color: #fff;
`

export const PageContainer = styled.div`
  position: relative;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
`
