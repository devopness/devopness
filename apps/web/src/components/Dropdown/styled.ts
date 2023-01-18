import styled, { css } from 'styled-components'
import { Colors } from './'
import { getColor, getFont } from '../../helpers/theme'

interface StyledProps {
  brokenSequence?: boolean
  bgColor?: string
  active?: boolean
  activeColor?: string
  disabled?: boolean | undefined
  color?: Colors
}

const borderBottom = css`
  border-top: 1px solid ${getColor('stroke')};
`

const setBackgroundActive = (color: string | undefined) => {
  return css`
    background-color: ${color};
  `
}

const colorIcon = css`
  > svg {
    color: #fff;
    fill: #fff;
  }
`

export const MenuContainer = styled.div<StyledProps>`
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  background-color: ${getColor('white')};
`

export const MenuOption = styled.div<StyledProps>`
  display: grid;
  grid-template-areas: 'badge text';
  grid-template-columns: auto auto;
  grid-column-gap: 10px;
  justify-content: start;
  align-items: center;
  font-family: ${getFont('robotoDefault')};
  cursor: ${(props) => (props?.disabled ? 'not-allowed' : 'pointer')};
  height: 42px;
  padding: 0 15px;
  opacity: ${({ disabled }) => (disabled ? 0.3 : 1)};
  ${(props) => props?.brokenSequence && borderBottom}
  ${(props) =>
    props?.active && !props?.disabled && setBackgroundActive(props.activeColor)}
  &:last-child {
    border-bottom: none;
    border-radius: 0px 0px 8px 8px;
  }
  &:hover {
    border-radius: 0;
    background-color: ${getColor('navigationHover')};
  }
`

export const Text = styled.span<StyledProps>`
  grid-area: text;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 500;
  font-size: 14px;
  color: ${({ color }) => color};
`

export const ContentBadge = styled.span<StyledProps>`
  grid-area: badge;

  display: flex;
  justify-content: center;
  align-items: center;
  width: 20px;
  height: 20px;
  background-color: ${(props) => props?.bgColor};
  border-radius: 5px;
  text-transform: uppercase;
  font-family: ${getFont('robotoDefault')};
  font-weight: bold;
  font-size: 14px;
  // margin: 0 5px;
  color: ${getColor('gray40')};

  ${(props) => props?.bgColor && colorIcon}
`

export const ClickableContainer = styled.div<StyledProps>`
  cursor: pointer;
  display: flex;
  height: 100%;
`

export const Grid = styled.div<StyledProps>`
  display: grid;
  grid-template-columns: auto 230px auto;
`

export const Wrapper = styled.div<StyledProps>`
  grid-column: 2 / 3;
`
