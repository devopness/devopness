import React from 'react'

import EmptyData from 'src/components/EmptyData'

import EMPTY_SERVERS from 'src/assets/images/actions_devopness.png'

import {
  DrawerContainer,
  DrawerHeader,
  DrawerBody,
  DrawerTitle,
} from './styled'

export interface DrawerContainerProps {
  active: boolean
}

const ProgressViewerDrawer = ({ active }: DrawerContainerProps) => {
  return (
    <DrawerContainer active={active}>
      <DrawerHeader>
        <DrawerTitle>Recent actions</DrawerTitle>
      </DrawerHeader>
      <DrawerBody>
        <EmptyData
          image={EMPTY_SERVERS}
          message="You don't have any actions created recently."
        />
      </DrawerBody>
    </DrawerContainer>
  )
}

export default ProgressViewerDrawer
