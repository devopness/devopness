import styled from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'

interface StyledProps {
  zIndex: number
  last?: boolean
  backgroundColorToArrow: string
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
}

export const Container = styled.article<StyledProps>`
  display: grid;
  grid-template-columns: auto auto;
  grid-template-areas: 'nodeContent iconArrow';
  grid-column-gap: 30px;
  justify-items: end;
  align-items: center;
  height: 100%;
  -webkit-box-sizing: border-box; /* Safari/Chrome, other WebKit */
  -moz-box-sizing: border-box; /* Firefox, other Gecko */
  box-sizing: border-box; /* Opera/IE 8+ */

  position: relative;
  cursor: pointer;
  background-color: white;
  transition: background-color 0.3s;

  &:hover {
    background-color: ${getColor('background')};

    &:after {
      background-color: ${getColor('background')};
    }
  }

  &:before {
    content: '';
    width: 100%;
    height: 1px;
    position: absolute;
    bottom: -1px;
    background-color: ${(props) =>
      props.last ? '#FFF' : props.backgroundColorToArrow};
    z-index: ${(props) => props.zIndex + 2};

    @media screen and (min--moz-device-pixel-ratio: 0) {
      left: -2px;
      padding: 0 1px;
    }
  }

  &:after {
    position: absolute;
    right: -23px;
    content: '';
    width: 44px;
    height: 44px;
    background-color: white;
    transition: background-color 0.5s;
    border-radius: 0px 10px 0px 0px;
    border: 1px solid ${getColor('stroke')};
    border-bottom: 0px;
    border-left: 0px;
    transform-origin: 50% 50%;
    transform: rotate(45deg);
    z-index: ${(props) => props.zIndex + 1};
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
  padding-left: 50px;
`

export const ContentBadge = styled.span<ContentBadgeProps>`
  grid-area: badge;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 24px;
  height: 24px;
  background-color: ${(props) => props.badgeBgColor};
  border-radius: 5px;
  text-transform: uppercase;
  font-family: ${getFont('robotoDefault')};
  font-weight: bold;
  font-size: 14px;
  color: ${getColor('gray40')};
  margin-left: 10px;

  > svg {
    color: #fff;
    fill: #fff;
  }
`

export const Text = styled.span`
  grid-area: text;
  color: ${getColor('gray40')};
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
      color: ${getColor('gray40')};
      fill: ${getColor('gray40')};
    }
  }
`
