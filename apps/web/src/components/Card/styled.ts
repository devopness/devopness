import styled, {css, StyledFunction } from 'styled-components'
import { getColor } from '../../app/helpers/theme'
import {MdAdd} from 'react-icons/md';
import {transparentize} from 'polished';

interface HeaderProps{
  type?: string;
}

const ellipsisStyle = css`
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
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
    return '1px solid #E3E8F9'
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

export const IconWrapper = styled.div`
    min-width: 36px;
    min-height: 36px;
    max-width: 36px;
    max-height: 36px;
    display: flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    grid-area:icon;
`;

export const Title = styled.span`
    font-size: 16px;
    font-weight: bold;
    color:#2E374E;
    grid-area: title;
    ${ellipsisStyle}
`;

export const Grid = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: 36px calc(100% - 85px) 20px;
    grid-template-rows: 18px 18px;
    grid-template-areas:    "icon title indicator"
    "icon subtitle subtitle";
    grid-gap: 0 15px;
    color:#9198A5;
`;

export const Indicator = styled.span<HeaderProps>`
    font-size: 16px;
    font-weight: bold;
    color:#2E374E;
    text-align: right;
    grid-area: indicator;
    visibility: ${p => getVisible(p.type)};
`;

export const Subtitle = styled.span`
    font-size: 13px;
    color:#9198A5;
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

export const IconAdd = styled(MdAdd)`
  cursor: pointer;
  transition: filter 0.3s;
  color: #9198A5;

  &:hover{
    filter: brightness(75%);
  }
`
