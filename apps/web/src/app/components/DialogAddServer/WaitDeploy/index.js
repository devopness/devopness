import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import get from 'lodash/get'

import Loader from 'app/components/core/Loader'
import DialogServerCreated from 'app/components/DialogServerCreated'

import { useServers } from 'app/redux/servers'
import { useProjects } from 'app/redux/projects'

import SetupLoaderView from './SetupLoaderView'
import CommandView from './CommandView'
import {
  Step,
  Header,
} from './styled'

const WaitStep = (props) => {
  const {
    isPooling,
    openedServer,
    stopStatusPooling,
    startStatusPooling,
    getConnectionCommand,
  } = useServers()
  const { openedProject } = useProjects()

  const getOpenedServerObject = get(openedServer, `actions[0]`, null)

  const [isSetupStep, setShowLastStep] = useState(false)

  const handleGoLastStep = () => {
    setShowLastStep(true)
  }

  const [newModalIsVisible, SetNewModalIsVisible] = useState(false)

  const handleSuccessClick = () => {
    SetNewModalIsVisible(true)
  }

  const handleClose = () => {
    SetNewModalIsVisible(false)
    props.handleClose()
  }

  // Pooling status
  useEffect(() => {
    const shouldStartPooling = (
      !getOpenedServerObject.step &&
      !isPooling &&
      openedServer.id
    )

    if (shouldStartPooling) {
      startStatusPooling(openedServer.id)
    }

    return stopStatusPooling
  }, [openedServer.connection_status])

  // Load connection command
  useEffect(() => {
    const shouldLoadConnectCommand = (
      !openedServer.connect_command &&
      openedServer.id
    )
    if (shouldLoadConnectCommand) {
      getConnectionCommand(openedServer.id)
    }
  }, [openedServer.connect_command])

  // Go to next step
  useEffect(() => {
    if (getOpenedServerObject.current_step === 1) {
      handleGoLastStep()
    }
  }, [openedServer.actions[0].current_step])

  return (
    <Step {...props}>
      <DialogServerCreated
        modalIsVisible={newModalIsVisible}
        handleClose={handleClose}
        userLogo={openedProject.logo_url}
      />

      <Header variant='h4'>
        {!openedServer.connect_command
          ? 'Getting connection command...'
          : ' It\'s coming!'}
      </Header>

      {openedServer.connect_command &&
      (!isSetupStep
        ? (
          <CommandView
            connectionCommand={openedServer.connect_command}
          />
        )
        : (
          <SetupLoaderView
            onSuccessClick={handleSuccessClick}
            step={getOpenedServerObject.current_step}
            maxSteps={getOpenedServerObject.total_steps}
            message={getOpenedServerObject.current_step_message}
          />
        )
      )}

      {!openedServer.connect_command && (
        <Loader variant='circle' text='Loading...' />
      )}
    </Step>
  )
}

WaitStep.propTypes = {
  data: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default WaitStep
