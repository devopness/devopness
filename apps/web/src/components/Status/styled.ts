import styled, { css } from 'styled-components'
import { getColor } from 'src/helpers/theme'

export const StatusContent = styled.div`
  display: flex;
  align-items: center;
`

interface Props {
  icon?: string
  revertOrientation?: boolean
}

export const IconContent = styled.div<Props>`
  color: ${({ color }) => (color ? getColor(color) : '#000')};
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
