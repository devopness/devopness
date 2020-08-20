import styled from 'styled-components'

import { getColor } from '../../../../app/helpers/theme'

export const ActionsContainer = styled.div`
  display: flex;
  justify-content: flex-end;

  > Button {
    margin: 0 5px;
  }
`

export const StatusContent = styled.div`
  display: flex;
  aling-items: center;
`

interface Props {
  icon?: string;
  revertOrientation?: boolean;
}

export const IconContent = styled.div<Props>`
  color: ${({ color }) => color ? getColor(color) : '#000'};
  width: 13px;
  height: 13px;
  ${({ icon, revertOrientation }) => {
    if (revertOrientation) {
      return icon ? 'margin-left: 9px' : 'margin-left: 10px'
    } else {
      return icon ? 'margin-right: 9px' : 'margin-right: 10px'
    }
  }};
`

export const Link = styled.a`
  text-decoration: none;
  color: ${getColor('primary')};
`
