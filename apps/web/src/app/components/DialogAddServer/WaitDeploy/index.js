import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

import DialogServerCreated from 'app/components/DialogServerCreated'

import { useServers } from 'app/redux/servers'
import { useProjects } from 'app/redux/projects'
import { getColor } from 'app/helpers/theme'

import {
  Text,
  Step,
  Header,
  WaitContainer,
  CircleLoader,
} from './styled'
import SetupLoaderView from './SetupLoaderView'
import CommandView from './CommandView'

const WaitStep = (props) => {
  const {
    isPooling,
    openedServer,
    stopStatusPooling,
    startStatusPooling,
    getConnectionCommand,
  } = useServers()
  const { openedProject } = useProjects()

  const isConnected = (
    openedServer.connection_status &&
    openedServer.connection_status !== '?'
  )

  // TODO since the backend is not ready yet, we use this bypass to check the SetupLoaderView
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
      !isConnected &&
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
          : ''}
      </Header>

      {openedServer.connect_command && (!isSetupStep // TODO: change to isConnected when backend is done
        ? (
          <CommandView
            connectionCommand={openedServer.connect_command}
            goToLastStep={handleGoLastStep}
          />
        )
        : (
          <SetupLoaderView onSuccessClick={handleSuccessClick} />
        )
      )}

      {!openedServer.connect_command && (
        <WaitContainer onClick={handleGoLastStep}>
          <CircleLoader color={getColor('secondaryVariant')} size={20} />

          <Text small>Loading...</Text>
        </WaitContainer>
      )}
    </Step>
  )
}

WaitStep.propTypes = {
  data: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default WaitStep
