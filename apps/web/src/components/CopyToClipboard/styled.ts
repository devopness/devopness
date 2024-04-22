import styled from 'styled-components'

import { getColor, getFont } from 'src/helpers/theme'

export const ContentMain = styled.div`
  display: flex;
  align-items: center;
`

export const ContentCopyAction = styled.div`
  width: 12px;
  height: 12px;
  padding: 0 15px;
  color: ${getColor('tailwind.gray.425')};
  opacity: 0;

  &:hover {
    opacity: 1;
  }

  > svg {
    fill: ${getColor('tailwind.gray.425')};
  }
`

export const ContentChildren = styled.span`
  user-select: all;
  max-width: calc(100% - 42px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${getFont('robotoDefault')};

  &:hover ~ ${ContentCopyAction} {
    opacity: 1;
  }
`

export const CopyAction = styled.div`
  cursor: pointer;
`
