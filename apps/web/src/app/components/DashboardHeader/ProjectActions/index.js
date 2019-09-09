import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'
import Computer from '@material-ui/icons/Computer'
import Cloud from '@material-ui/icons/Cloud'

import DialogAddServer from 'app/components/DialogAddServer'
import Button from 'app/components/core/Button'

import useProfile from 'app/redux/profile'

import {
  GridContainer,
} from './styled'

const ProjectActions = ({ profile }) => {
  const [modalIsVisible, setModalIsVisible] = useState(false)
  const handleServerSetup = () => {
    !profile.onboardingIsFinished && profile.setOnboardingFinished()
    setModalIsVisible(true)
  }

  return (
    <GridContainer container spacing={3}>
      <DialogAddServer
        modalIsVisible={modalIsVisible}
        handleClose={() => setModalIsVisible(false)}
      />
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
        <Button variant='icon' icon={<Computer />}>
          phpMyAdmin
        </Button>
      </Grid>
    </GridContainer>
  )
}

ProjectActions.propTypes = {
  profile: PropTypes.object.isRequired,
}

export default useProfile(ProjectActions)
