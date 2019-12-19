import React, { useState } from 'react'

import { useProjects } from 'app/redux/projects'
import StepperAddServer from 'app/components/StepperAddServer'
import DialogServerCreated from 'app/components/DialogServerCreated'

import {
  ComponentContainer,
  GridContainer,
  TitleContainer,
  Title,
} from './styled'

const AddServer = () => {
  const { openedProject } = useProjects()
  const [newModalIsVisible, setNewModalIsVisible] = useState(false)

  const handleClose = () => {
    setNewModalIsVisible(false)
  }

  return (
    <ComponentContainer>

      <DialogServerCreated
        modalIsVisible={newModalIsVisible}
        handleClose={handleClose}
        userLogo={openedProject.logo_url}
      />

      <TitleContainer>
        <Title>Server Setup</Title>
      </TitleContainer>

      <GridContainer>
        <StepperAddServer />
      </GridContainer>
    </ComponentContainer>
  )
}

export default AddServer
