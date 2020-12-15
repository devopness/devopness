import styled, { css } from 'styled-components'

import { getColor, getFont } from '../../../app/helpers/theme'

interface NavigateContentStyledProps {
  breakNavigate: boolean;
}

interface StyledProps {
  selected: boolean;
  last: boolean;
}

const breakNavigate = css`
  &:after {
    grid-area: break;
    content: '/';
    font-size: 16px;
    line-height: 0;
  }
`

export const NavigateContent = styled.div<NavigateContentStyledProps>`
  display: grid;
  align-items: center;
  grid-template-areas: "text icon break";
  grid-template-columns: auto auto auto;
  grid-column-gap: 5px;
  margin-right: 10px;
  cursor: pointer;

  ${(props) => {
    if (props?.breakNavigate) {
      return breakNavigate
    }
  }}
`

export const NavigateText = styled.span<StyledProps>`
  grid-area: text;
  font-size: 14px;
  font-weight: ${(props) => props.last ? 500 : 'normal'};
  font-family: ${getFont('robotoDefault')};
  color: ${(props) => props.selected ? getColor('gray50') : getColor('gray40')};

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    color: ${getColor('gray40')};
  }
`

export const NavigateIcon = styled.div`
  grid-area: icon;
  line-height: 0;
`
