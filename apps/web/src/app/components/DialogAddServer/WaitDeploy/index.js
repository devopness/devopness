import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import get from 'lodash/get'

import Loader from 'app/components/core/Loader'
import DialogServerCreated from 'app/components/DialogServerCreated'

import { useServers } from 'app/redux/servers'
import { useProjects } from 'app/redux/projects'
import { useActions } from 'app/redux/actions'

import SetupLoaderView from './SetupLoaderView'
import CommandView from './CommandView'
import {
  Step,
  Header,
} from './styled'

const WaitStep = (props) => {
  const { actions } = useActions()
  const {
    isPooling,
    openedServer,
    stopStatusPooling,
    startStatusPooling,
    getConnectionCommand,
  } = useServers()
  const { openedProject } = useProjects()
  const serverActions = actions.filter(item => item.resource_entity === 'server')

  const openedServerActions = get(serverActions, '[0]', null)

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
      openedServerActions &&
      !openedServerActions.step &&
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
    (
      openedServerActions &&
      openedServerActions.current_step
    ) && handleGoLastStep()
  }, [openedServerActions && openedServerActions.current_step])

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
        (!isSetupStep || !openedServerActions
          ? (
            <CommandView
              connectionCommand={openedServer.connect_command}
            />
          )
          : (
            <SetupLoaderView
              onSuccessClick={handleSuccessClick}
              step={openedServerActions.current_step}
              maxSteps={openedServerActions.total_steps}
              message={openedServerActions.current_step_message}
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
