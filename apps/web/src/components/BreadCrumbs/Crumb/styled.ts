import styled, { css } from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'

interface StyledProps {
  // transient prop to avoid forwarding to DOM
  $zIndex?: number
  $last?: boolean
  $isLeadingWithoutLogo?: boolean
  /**
   * Higher values shrink first when the breadcrumb row runs out of space.
   * Older crumbs get a higher weight so they give up space before newer ones.
   */
  $shrinkWeight?: number
}

interface NodeContentProps {
  $zIndex?: number
  order: number
}

interface ContentIconArrowProps {
  $zIndex?: number
}

interface ContentBadgeProps {
  $badgeBgColor?: string
  $badgeColor?: string
}

export const Container = styled.div<StyledProps>`
  display: flex;
  height: 100%;
  /* enough room for the icon + ~4 characters of the label, even when squeezed */
  min-width: calc(96px + 4ch);
  box-sizing: border-box;
  z-index: ${(props) => props.$zIndex};
  flex-shrink: ${({ $shrinkWeight }) => $shrinkWeight ?? 1};
  position: relative;
  cursor: pointer;
  margin-left: ${({ $isLeadingWithoutLogo }) =>
    $isLeadingWithoutLogo ? 0 : '-32px'};

  &:hover {
    &:after {
      background-color: ${getColor('indigo.10')};
    }

    /** Styles for the arrow separator between breadcrumbs */
    & .arrow-head svg {
      fill: ${getColor('indigo.10')};
    }
  }
`

export const Wrapper = styled.article`
  display: flex;
  height: 100%;
  min-width: 0;
  position: relative;
  margin-left: -23px;
`

export const NodeContentContainer = styled.div`
  display: flex;
  min-width: 0;
  justify-items: end;
  align-items: center;
  background-color: white;
  position: relative;
  z-index: 2;
  padding-left: 3rem;

  ${Container}:hover & {
    background-color: ${getColor('indigo.10')};
  }
`

export const NodeContent = styled.div<NodeContentProps>`
  grid-area: nodeContent;
  display: grid;
  min-width: 0;
  grid-template-columns: auto 1fr;
  grid-template-areas: 'badge text';
  grid-column-gap: 10px;
  align-items: center;
  height: 63px;
  z-index: ${(props) => (props.$zIndex || 0) + 5};
  padding: 0 30px 0 15px;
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

export const Text = styled.span`
  grid-area: text;
  color: ${getColor('blue.800')};
  font-family: ${getFont('roboto')};
  font-weight: bold;
  font-size: 14px;
  line-height: normal;
  user-select: none;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const ContentIconArrow = styled.span<ContentIconArrowProps>`
  grid-area: iconArrow;
  z-index: ${(props) => (props.$zIndex || 0) + 2};

  span {
    display: flex;
    justify-content: center;
    align-items: center;
    transition: 0.3s;
    border-radius: 20px;
    height: 24px;
    width: 24px;

    &:hover {
      background-color: ${getColor('slate.300')};
    }

    svg {
      color: ${getColor('blue.800')};
      fill: ${getColor('blue.800')};
    }
  }
`
