import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import PropTypes from 'prop-types'
import { get } from 'lodash'

import DialogServerCreated from 'app/components/DialogServerCreated'

import { useServers } from 'app/redux/servers'
import { useProjects } from 'app/redux/projects'
import { useActions } from 'app/redux/actions'

import SetupLoaderView from './SetupLoaderView'
import CommandView from './CommandView'

import { Loader, Header } from './styled'
import { WaitDeployItem, Step } from '../styled'

const WaitStep = (props) => {
  const {
    openedServer,
    getConnectionCommand,
  } = useServers()

  const { openedProject, projectsList, upsertApplication } = useProjects()
  const { getFilteredActionsByResource } = useActions()

  const openedServerActions = getFilteredActionsByResource('server')

  const [isSetupStep, setShowLastStep] = useState(false)

  const handleGoLastStep = () => {
    setShowLastStep(true)
  }
  const [newModalIsVisible, SetNewModalIsVisible] = useState(false)

  const handleSuccessClick = () => {
    upsertApplication({
      'name': 'default.app',
      'framework': 'laravel',
      'programming_language': 'php',
      'project_id': openedProject.id,
      'public_directory': '/public'
    })
    SetNewModalIsVisible(true)
  }

  const handleClose = () => {
    SetNewModalIsVisible(false)
    props.handleClose()
    navigate(`/projects/${openedProject.id}`)
  }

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
    const currentServerStep = get(openedServerActions, 'current_step')

    currentServerStep && handleGoLastStep()
  }, [openedServerActions && openedServerActions.current_step])

  useEffect(() => {
    return setShowLastStep(false)
  }, [])

  return (
    <Step StepItem={WaitDeployItem} {...props}>
      <DialogServerCreated
        modalIsVisible={newModalIsVisible}
        handleClose={handleClose}
        userLogo={projectsList && projectsList[projectsList.length - 1].logo_url}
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
