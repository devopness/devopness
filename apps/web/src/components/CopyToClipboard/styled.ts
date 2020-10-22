import styled from 'styled-components'

import { getColor, getFont } from '../../app/helpers/theme'

export const ContentMain = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const ContentCopyAction = styled.div`
  width: 12px;
  height: 12px;
  padding: 0 15px;
  color: ${getColor('gray50')};
  opacity: 0;

  &:hover {
    opacity: 1;
  }

  > svg {
    fill: ${getColor('gray50')};
  }
`

export const ContentChildren = styled.span`
  user-select: all;
  width: calc(100% - 42px);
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
