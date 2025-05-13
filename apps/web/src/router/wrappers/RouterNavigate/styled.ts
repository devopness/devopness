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

  min-height: 28px;
  min-width: 28px;
  border-radius: 50%;
  cursor: pointer;
  background-color: ${getColor('slate.600')};
  color: #fff;
  border: none;

  &:hover {
    background-color: ${getColor('blue.800')};
    filter: brightness(70%);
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
