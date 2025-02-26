import styled from 'styled-components'

import { getColor, getFont } from 'src/helpers/theme'

export const ContentMain = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
`

export const ContentCopyAction = styled.div`
  width: 12px;
  height: 12px;
  padding: 0 15px;
  color: ${getColor('gray.615')};
  opacity: 0;

  &:hover {
    opacity: 1;
  }

  > svg {
    fill: ${getColor('gray.615')};
  }
`

export const ContentChildren = styled.span`
  user-select: all;
  max-width: calc(100% - 42px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${getFont('roboto')};

  &:hover ~ ${ContentCopyAction} {
    opacity: 1;
  }
`

export const CopyAction = styled.div`
  cursor: pointer;
`
