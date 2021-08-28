import styled from 'styled-components'

import { DrawerContainerProps } from './ProgressViewerDrawer/ProgressViewerDrawer.types'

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

export const FlexContainer = styled.div`
  display: flex;
`

export const DrawerContainer = styled.main<DrawerContainerProps>`
  width: ${({ active }) => (active ? 'calc(100vw - 320px)' : '100vw')};
  box-sizing: border-box;
`
