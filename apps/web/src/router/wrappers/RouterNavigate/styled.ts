import styled from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'

export const Nav = styled.div`
  position: sticky;
  top: 0px;
  z-index: 999;
  background: ${getColor('white')};
`

export const AvatarTrigger = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.06);
  }
`

export const NavbarUserName = styled.span`
  font-family: ${getFont('roboto')};
  font-size: 14px;
  font-weight: 500;
  color: ${getColor('slate.600')};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 140px;

  @media (max-width: 768px) {
    display: none;
  }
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

export const UserBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px 10px;
`

export const UserAvatar = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;

  height: 36px;
  width: 36px;
  border-radius: 50%;
  background-color: ${getColor('slate.600')};
  color: #fff;

  font-family: ${getFont('roboto')};
  font-size: 15px;
  font-weight: 500;
  text-transform: uppercase;
`

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`

export const UserName = styled.span`
  font-family: ${getFont('roboto')};
  font-size: 14px;
  font-weight: 500;
  color: ${getColor('slate.600')};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 160px;
`

export const UserEmail = styled.span`
  font-family: ${getFont('roboto')};
  font-size: 12px;
  color: ${getColor('slate.450')};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 160px;
`

export const UserBlockDivider = styled.hr`
  border: none;
  border-top: 1px solid ${getColor('slate.300')};
  margin: 0;
`
