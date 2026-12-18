import styled from 'styled-components'

import type { DrawerContainerProps } from './ProgressViewerDrawer'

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
  justify-content: space-between;

  @media (max-width: 768px) {
    gap: 16px;
    flex-direction: column;
  }
`

export const DrawerContainer = styled.main<{
  $active?: DrawerContainerProps['active']
}>`
  width: 100%;
  box-sizing: border-box;
  cursor: ${({ $active }) => ($active ? 'auto' : 'not-allowed')};

  table th:first-child,
  td.normal-td:first-child,
  tr.indented td.normal-td:nth-child(2) {
    padding-left: 16px;
  }

  table th:last-child,
  td.normal-td:last-child {
    padding-right: 16px;
  }

  tr:has(button[data-log-toggle]:enabled) {
    cursor: pointer;
  }
`
