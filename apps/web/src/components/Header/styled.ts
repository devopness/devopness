import styled, { css } from 'styled-components'

import { getColor, getFont } from 'src/helpers/theme'

interface ContentBadgeProps {
  $badgeBgColor?: string
  $badgeColor?: string
}

export const Container = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px 0 16px;

  @media (min-width: 600px) {
    display: none;
  }
`

export const ContainerTitle = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
  max-width: 80%;
`

export const HeaderTitle = styled.h2`
  font-family: ${getFont('roboto')};
  font-size: 24px;
  font-weight: 500;
  word-break: break-word;
  max-width: 100%;
`

export const ContentBadge = styled.span<ContentBadgeProps>`
  ${({ $badgeBgColor, $badgeColor }) => css`
    grid-area: badge;
    display: flex;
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
    margin-left: 10px;

    > svg {
      color: #fff;
      fill: #fff;
    }
  `}
`
