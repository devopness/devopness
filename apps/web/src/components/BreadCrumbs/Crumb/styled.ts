import styled, { css } from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'
import { ArrowShape } from 'src/components/Shared/Arrow/styled'

interface StyledProps {
  zIndex: number
  last?: boolean
}

interface NodeContentProps {
  zIndex: number
  order: number
}

interface ContentIconArrowProps {
  zIndex: number
}

interface ContentBadgeProps {
  badgeBgColor?: string
  badgeColor?: string
}

export const Container = styled.div<StyledProps>`
  display: flex;
  height: 100%;
  box-sizing: border-box;
  z-index: ${(props) => props.zIndex};
  position: relative;
  cursor: pointer;
  margin-left: -32px;

  &:after {
    content: ' ';
    display: ${({ last }) => (last ? 'initial' : 'none')};
    position: absolute;
    bottom: -1px;
    left: 1px;
    width: calc(100% - 33px);
    height: 2px;
    background-color: white;
    z-index: 10;
  }

  &:hover {
    &:after {
      background-color: ${getColor('background')};
    }

    & ${ArrowShape} {
      fill: ${getColor('background')};
    }
  }
`

export const Wrapper = styled.article`
  display: flex;
  height: 100%;
  position: relative;
  margin-left: -23px;
`

export const NodeContentContainer = styled.div`
  display: flex;
  justify-items: end;
  align-items: center;
  background-color: white;
  position: relative;
  z-index: 2;
  left: -1px;
  padding-left: 20px;

  ${Container}:hover & {
    background-color: ${getColor('background')};
  }
`

export const NodeContent = styled.div<NodeContentProps>`
  grid-area: nodeContent;
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-areas: 'badge text';
  grid-column-gap: 10px;
  align-items: center;
  height: 63px;
  z-index: ${(props) => props.zIndex + 5};
  padding: 0 30px 0 15px;
`

export const ContentBadge = styled.span<ContentBadgeProps>`
  ${({ badgeBgColor, badgeColor }) => css`
    grid-area: badge;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 24px;
    height: 24px;
    background-color: ${badgeBgColor};
    border-radius: 5px;
    text-transform: uppercase;
    font-family: ${getFont('robotoDefault')};
    font-weight: bold;
    font-size: 14px;
    color: ${badgeColor || getColor('tailwind.gray.600')};
    margin-left: 10px;

    > svg {
      color: #fff;
      fill: #fff;
    }
  `}
`

export const Text = styled.span`
  grid-area: text;
  color: ${getColor('tailwind.gray.600')};
  font-family: ${getFont('robotoDefault')};
  font-weight: bold;
  font-size: 14px;
  line-height: normal;
  user-select: none;
`

export const ContentIconArrow = styled.span<ContentIconArrowProps>`
  grid-area: iconArrow;
  z-index: ${(props) => props.zIndex + 2};

  span {
    display: flex;
    justify-content: center;
    align-items: center;
    transition: 0.3s;
    border-radius: 20px;
    height: 24px;
    width: 24px;

    &:hover {
      background-color: ${getColor('gray20')};
    }

    svg {
      color: ${getColor('tailwind.gray.600')};
      fill: ${getColor('tailwind.gray.600')};
    }
  }
`
