import styled, { css } from 'styled-components'

import { getColor, getFont } from '../../../helpers/theme'

interface NavigateContentStyledProps {
  breakNavigate: boolean
  cursorPointer?: boolean
}

interface StyledProps {
  selected: boolean
  last: boolean
}

const breakNavigate = css`
  &:after {
    color: ${getColor('secondary')};
    grid-area: break;
    content: '/';
    font-size: 16px;
    line-height: 0;
  }
`

export const NavigateContent = styled.div<NavigateContentStyledProps>`
  display: grid;
  align-items: center;
  grid-template-areas: 'text icon break';
  grid-template-columns: auto auto auto;
  grid-column-gap: 5px;
  margin-right: 10px;
  cursor: ${({ cursorPointer }) => (cursorPointer ? 'pointer' : 'default')};

  ${(props) => {
    if (props?.breakNavigate) {
      return breakNavigate
    }
  }}

  & span {
    display: flex;

    a {
      margin: 0;
    }
  }
`

export const NavigateText = styled.span<StyledProps>`
  grid-area: text;
  font-size: 14px;
  font-weight: ${(props) => (props.last ? 500 : 'normal')};
  font-family: ${getFont('robotoDefault')};
  color: ${(props) =>
    props.selected ? getColor('gray50') : getColor('tailwind.gray.600')};

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    color: ${getColor('tailwind.gray.600')};
  }
`

export const NavigateIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  grid-area: icon;
  color: ${getColor('secondary')};
  transition: all ease 0.3s;
  &:hover {
    background-color: ${getColor('gray20')};
  }
`
