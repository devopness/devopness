import React, { useState } from 'react'
import Grid from '@material-ui/core/Grid'
import Computer from '@material-ui/icons/Computer'
import Cloud from '@material-ui/icons/Cloud'

import DialogAddServer from 'app/components/DialogAddServer'
import Button from 'app/components/core/Button'
import DialogServerCreated from 'app/components/DialogServerCreated'

import { useProjects } from 'app/redux/projects'
import { useProfile } from 'app/redux/profile'

import {
  GridContainer,
} from './styled'

const ProjectActions = () => {
  const profile = useProfile()
  const [modalIsVisible, setModalIsVisible] = useState(false)
  const handleServerSetup = () => {
    !profile.onboardingIsFinished && profile.setOnboardingFinished()
    setModalIsVisible(true)
  }
  const [newModalIsVisible, setNewModalIsVisible] = useState(false)

  const handleSuccessClick = () => {
    setNewModalIsVisible(true)
  }

  const { openedProject } = useProjects()

  const handleClose = () => {
    setNewModalIsVisible(false)
  }

  return (
    <div>
      <DialogServerCreated
        modalIsVisible={newModalIsVisible}
        handleClose={handleClose}
        userLogo={openedProject.logo_url}
      />

      <DialogAddServer
        modalIsVisible={modalIsVisible}
        handleClose={() => setModalIsVisible(false)}
      />

      <GridContainer container spacing={3}>
        <Grid item xs={12} sm={6} md={12}>
          <Button
            id='project-server'
            variant='icon'
            icon={<Cloud />}
            onClick={handleServerSetup}
          >
            Self Hosted
          </Button>
        </Grid>

        <Grid item xs={12} sm={6} md={12}>
          <Button
            variant='icon'
            icon={<Computer />}
            onClick={handleSuccessClick} // FIXME put a real event here
          >
            phpMyAdmin
          </Button>
        </Grid>
      </GridContainer>
    </div>
  )
}

export default ProjectActions
