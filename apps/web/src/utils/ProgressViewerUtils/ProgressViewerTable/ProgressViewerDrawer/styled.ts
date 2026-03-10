import { getFont } from 'src/helpers/theme'
import styled from 'styled-components'

import type { DrawerContainerProps } from './'

export const DrawerContainer = styled.aside<{
  $active: DrawerContainerProps['active']
}>`
  width: ${({ $active }) => ($active ? 320 : 0)}px;
  display: ${({ $active }) => !$active && 'none'};
  min-height: calc(100vh - 254px);
  border-left: 1px solid #e3e8f9;
  transition: 0.5s all;

  @media (max-width: 768px) {
    width: 100%;
    border-left: 0;
    min-height: auto;
  }
`

export const DrawerHeader = styled.div`
  display: flex;
  align-items: flex-end;
  width: 100%;
  height: 77px;
  background-color: #f5f6ff;
  border-bottom: 1px solid #e3e8f9;
  padding: 10px 30px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 10px 16px;
  }
`

export const DrawerBody = styled.div`
  min-height: calc(100% - 77px);
  box-sizing: border-box;
  flex-direction: column;
  grid-row-gap: 42px;
  padding: 42px 30px;
  display: flex;

  @media (max-width: 768px) {
    padding: 30px 16px;
  }
`

export const DrawerTitle = styled.h2`
  font-family: ${getFont('roboto')};
  font-size: 14px;
  font-weight: 500;
  color: #2e364e;
  margin: 0px;
  text-transform: uppercase;
`
