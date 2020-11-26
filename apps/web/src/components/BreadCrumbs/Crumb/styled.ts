import styled from 'styled-components'

import { getColor, getFont } from '../../../app/helpers/theme'
import currentRoute from '../../../app/helpers/currentRoute'

interface StyledProps {
  zIndex: number;
  last?: boolean;
  primaryColor?: string;
}

interface NodeContentProps extends StyledProps {
  order: number;
}

interface ContentBadgeProps {
  badgeBgColor?: string;
}

const getBGColor = (props: StyledProps) => {
  if (props?.last) {
    return '#FFF'
  } else if (props?.primaryColor) {
    return props.primaryColor
  } else {
    return currentRoute().stroke
  }
}

export const Container = styled.article<StyledProps>`
  display: grid;
  grid-template-columns: 1fr 20px;
  grid-template-areas: "avatarText iconArrow";
  grid-column-gap: 30px;
  justify-items: end;
  align-items: center;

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
    background-color: ${(props) => getBGColor(props)};
    z-index: ${props => (props.zIndex + 2)};

    @media screen and (min--moz-device-pixel-ratio:0) {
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
    border-radius: 0px 10px 0px 0px ;
    border: 1px solid ${getColor('stroke')};
    border-bottom: 0px;
    border-left: 0px;
    transform-origin: 50% 50%;
    transform: rotate(45deg);
    z-index: ${props => (props.zIndex + 1)};
  }
`

export const NodeContent = styled.div<NodeContentProps>`
  grid-area: avatarText;
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-areas: "badge text";
  grid-column-gap: 10px;
  align-items: center;
  width: max-content;
  height: 100%;
  padding-left: ${props => (props.order > 0) ? '50px' : '30px'}
  z-index: ${props => (props.zIndex + 5)};
`

export const ContentBadge = styled.span<ContentBadgeProps>`
  grid-area: badge;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 24px;
  height: 24px;
  background-color: ${props => props?.badgeBgColor};
  border-radius: 5px;
  text-transform: uppercase;
  font-family: ${getFont('robotoDefault')};
  font-weight: bold;
  font-size: 14px;
  color: ${getColor('gray40')};

  > svg {
    color: #FFF;
    fill: #FFF;
  }
`

export const Text = styled.span`
  grid-area: text;
  max-width: 100%;
  color: ${getColor('gray40')};
  font-family: ${getFont('robotoDefault')};
  font-weight: bold;
  font-size: 14px;
  line-height: normal;
`

export const ContentIconArrow = styled.span<StyledProps>`
  grid-area: iconArrow;
  z-index: ${props => (props.zIndex + 2)};

  span {
    display: flex;
    justify-content: center;
    align-items: center;
    transition: 0.3s;
    border-radius: 20px
    height: 24px;
    width: 24px;

    &:hover {
      background-color: #E3E8F9;
    }

    svg {
      color: #2E374E;
      fill: #2E374E;
    }
  }
`
