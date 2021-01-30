import styled, { css } from 'styled-components'
import { getColor, getFont } from '../../helpers/theme'
import { transparentize } from 'polished'

interface HeaderProps {
  headerBackgroundColor: string;
}

interface IndicatorProps {
  visible?: boolean;
}
interface GridProps {
  singleLineGrid?: boolean;
}

interface AvatarWrapperProps {
  avatarWrapperBackgroundColor: string;
}

interface IconAddProps {
  visible: boolean;
}

const ellipsisStyle = css`
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
`

const twoLineGrid = css`
  width: 100%;
  display: grid;
  grid-template-columns: 36px calc(100% - 85px) 20px;
  grid-template-rows: 18px 18px;
  grid-template-areas:
    "icon title indicator"
    "icon subtitle subtitle";
  grid-gap: 0 15px;
  color:${getColor('gray50')};
`

const singleLineGrid = css`
  width: 100%;
  display: grid;
  grid-template-columns: 36px calc(100% - 85px) 20px;
  grid-template-rows: 36px;
  grid-template-areas:
    "icon title indicator";
  grid-gap: 0 15px;
  align-items: center;
  color:${getColor('gray50')};
`

export const EllipsisColor = styled.div`
  color: ${getColor('secondary')};
`

export const Container = styled.div`
    display: flex;
    height: 105px;
    width: relative;
    border-radius: 10px;
    border: 1px solid ${getColor('stroke')};
    background-color: ${getColor('white')};
    box-sizing: border-box;
    font-family: 'Roboto';
    overflow: hidden;
    flex-direction: column;
    align-items: center;
`

export const AvatarWrapper = styled.div<AvatarWrapperProps>`
    min-width: 36px;
    min-height: 36px;
    max-width: 36px;
    max-height: 36px;
    display: flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    grid-area:icon;
    border-radius: 5px;
    background-color: ${props => props.avatarWrapperBackgroundColor};
`

export const Title = styled.span`
    font-size: 16px;
    font-weight: bold;
    color: ${getColor('secondary')};
    grid-area: title;
    ${ellipsisStyle}
`

export const Grid = styled.div<GridProps>`
  ${props => props?.singleLineGrid ? singleLineGrid : twoLineGrid}
`

export const Indicator = styled.span<IndicatorProps>`
    font-size: 16px;
    font-weight: bold;
    color: ${getColor('secondary')};
    text-align: right;
    grid-area: indicator;
    visibility: ${props => props.visible ? 'visible' : 'hidden'};
`

export const Subtitle = styled.span`
    font-size: 13px;
    color:${getColor('gray50')};
    max-width: calc(100% - 20px);
    grid-area: subtitle;
    ${ellipsisStyle}
`

export const Header = styled.div<HeaderProps>`
    display: flex;
    flex-direction: row;
    height: 63px;
    max-height: 63px;
    width: 100%;
    max-width: 100%;
    padding: 14px 15px 0 15px;
    box-sizing: border-box;
    border-bottom: ${props => `1px solid ${props?.headerBackgroundColor ? props?.headerBackgroundColor : getColor('gray20')}`};
    background-color: ${props => props?.headerBackgroundColor ? `${transparentize(0.8, props.headerBackgroundColor)}` : 'transparent'};
`

export const Footer = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    height: 42px;
    max-width: 100%;
    width: 100%;
    padding: 15px 0 15px 15px;
    box-sizing: border-box;
`

export const IconContent = styled.span<IconAddProps>`
  cursor: pointer;
  transition: filter 0.3s;
  width: 20px;
  height: 20px;
  display: ${props => (props.visible !== false) ? 'block' : 'none'};

  &:hover{
    filter: brightness(75%);
  }
`

export const LetterAvatar = styled.span`
  fontSize: 23px;
  font-Weight: 700;
  font-Family: ${getFont('robotoDefault')};
  color: ${getColor('secondary')};
`
