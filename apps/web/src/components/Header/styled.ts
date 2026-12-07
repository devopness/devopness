import { getColor, getFont } from 'src/helpers/theme'
import styled, { css } from 'styled-components'

interface ContentBadgeProps {
  $badgeBgColor?: string
  $badgeColor?: string
}

export const Container = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 0 16px 0 44px;

  @media (min-width: 600px) {
    display: none;
  }
`

export const ContainerTitle = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
  flex: 1;
  min-width: 0;
`

export const HeaderTitle = styled.h2`
  font-family: ${getFont('roboto')};
  font-size: 24px;
  font-weight: 500;
  min-width: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const ContentBadge = styled.span<ContentBadgeProps>`
  ${({ $badgeBgColor, $badgeColor }) => css`
    grid-area: badge;
    display: flex;
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    width: 24px;
    height: 24px;
    background-color: ${$badgeBgColor};
    border-radius: 5px;
    text-transform: uppercase;
    font-family: ${getFont('roboto')};
    font-weight: bold;
    font-size: 14px;
    color: ${$badgeColor || getColor('blue.800')};

    > svg {
      color: #fff;
      fill: #fff;
    }
  `}
`
