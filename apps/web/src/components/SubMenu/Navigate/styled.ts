import styled, { css } from 'styled-components'

import { getColor, getFont } from '@devopness/ui-react'

interface NavigateContentStyledProps {
  breakNavigate: boolean
  cursorPointer?: boolean
}

const breakNavigate = css`
  &:after {
    color: ${getColor('blue.950')};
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

interface NavigateTextProps {
  selected: boolean
  last: boolean
}

export const NavigateText = styled.span<NavigateTextProps>`
  grid-area: text;
  font-size: 14px;
  font-weight: ${(props) => (props.last ? 500 : 'normal')};
  font-family: ${getFont('roboto')};
  color: ${(props) =>
    props.selected ? getColor('gray.615') : getColor('blue.800')};

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    color: ${getColor('blue.800')};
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
  color: ${getColor('blue.950')};
  transition: all ease 0.3s;
  &:hover {
    background-color: ${getColor('slate.300')};
  }
`
