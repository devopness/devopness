import styled from 'styled-components'

import { getFont } from 'src/helpers/theme'

import { DrawerContainerProps } from './'

export const DrawerContainer = styled.aside<
  Pick<DrawerContainerProps, 'active'>
>`
  width: ${({ active }) => (active ? 320 : 0)}px;
  display: ${({ active }) => !active && 'none'};
  height: calc(100vh - 254px);
  border-left: 1px solid #e3e8f9;
  transition: 0.5s all;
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
`

export const DrawerBody = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  grid-row-gap: 42px;
  padding: 42px 30px;
  box-sizing: border-box;
  overflow: hidden auto;
  height: calc(100% - 77px);
`

export const DrawerTitle = styled.h2`
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
  font-weight: 500;
  color: #2e364e;
  margin: 0px;
`
