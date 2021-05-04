import styled from 'styled-components'

interface IconContentProps {
  icon?: string
  revertOrientation?: boolean
}

export const StatusContent = styled.div`
  display: flex;
  align-items: center;
`

export const IconContent = styled.div<IconContentProps>`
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
