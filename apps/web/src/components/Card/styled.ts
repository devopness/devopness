import styled, {css, StyledFunction } from 'styled-components'
import { getColor } from '../../app/helpers/theme'
import {MdAdd} from 'react-icons/md';
import {transparentize} from 'polished';
import React from 'react';

interface HeaderProps{
  type?: string;
  singleLineGrid?: boolean;
  backgroundColor?: string;
  visible?: boolean;
}

export const createLetterIcon = (firstLetterIcon: string) =>{
  return React.createElement('span', { style: { fontSize: '23px', fontWeight: 700, fontFamily: 'Roboto', color: getColor('secondary') }, children: firstLetterIcon })
}

export const createIconElement = (icon: any ) => {
  return React.createElement(icon, { size: 24, color: getColor('white') })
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

const getVisible = (type: string | undefined) => {
  if (type === 'project'){
    return 'hidden'
  }else{
    return 'visible'
  }
}

const getBorderColor = (type: string | undefined, color: string) =>{
  if (type === 'project'){
    return `1px solid ${getColor('gray20')}`
  }else{
    return `1px solid ${color}`
  }
}

const getBackgorundColor = (type: string | undefined, color: string) =>{
  if (type === 'project'){
    return 'transparent'
  }else{
    return `${transparentize(0.8,color)}`
  }
}

export const EllipsisColor = styled.div`
  color: ${getColor('secondary')};
`;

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
`;

export const IconWrapper = styled.div<HeaderProps>`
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
    background-color: ${props => props.backgroundColor};
`;

export const Title = styled.span`
    font-size: 16px;
    font-weight: bold;
    color: ${getColor('secondary')};
    grid-area: title;
    ${ellipsisStyle}
`;

export const Grid = styled.div<HeaderProps>`
  ${props => props?.singleLineGrid ? singleLineGrid : twoLineGrid}
`;

export const Indicator = styled.span<HeaderProps>`
    font-size: 16px;
    font-weight: bold;
    color: ${getColor('secondary')};
    text-align: right;
    grid-area: indicator;
    visibility: ${p => getVisible(p.type)};
`;

export const Subtitle = styled.span`
    font-size: 13px;
    color:${getColor('gray50')};
    max-width: calc(100% - 20px);
    grid-area: subtitle;
    ${ellipsisStyle}
`;

export const Header = styled.div<HeaderProps>`
    display: flex;
    flex-direction: row;
    height: 63px;
    max-height: 63px;
    width: 100%;
    max-width: 100%;
    padding: 14px 15px 0 15px;
    box-sizing: border-box;
    border-bottom: ${p => getBorderColor(p.type, p.color!)};
    background-color: ${p => getBackgorundColor(p.type, p.color!)};
`;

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
`;

export const IconAdd = styled(MdAdd)<HeaderProps>`
  cursor: pointer;
  transition: filter 0.3s;
  color: ${getColor('gray50')};
  width: 20px;
  height: 20px;
  display: ${props => (props.visible !== false) ? 'block':'none' };

  &:hover{
    filter: brightness(75%);
  }
`
