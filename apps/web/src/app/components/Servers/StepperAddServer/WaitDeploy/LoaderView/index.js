import React, { useState } from 'react'
import { navigate } from '@reach/router'
import PropTypes from 'prop-types'
import find from 'lodash/find'

import DialogServerCreated from 'app/components/Servers/DialogServerCreated'

import { useProjects } from 'app/redux/projects'
import { useActions } from 'app/redux/actions'
import { useServers } from 'app/redux/servers'

import SetupLoaderView from '../SetupLoaderView'
import { Header, WaitDeployItem, Step } from '../../styled'

const LoaderView = (props) => {
  const [newModalIsVisible, SetNewModalIsVisible] = useState(false)
  const { openedProject, projectsList } = useProjects()
  const { getFilteredActionsByResource } = useActions()
  const { openedServer } = useServers()

  const openedServerActions = find(
    getFilteredActionsByResource('server'), action => action.server_id === openedServer.id
  )

  const handleSuccessClick = () => {
    SetNewModalIsVisible(true)
  }

  const handleClose = () => {
    SetNewModalIsVisible(false)
    props.handleClose()
    navigate(`/projects/${openedProject.id}/`)
  }

  return (
    <Step StepItem={WaitDeployItem} {...props}>
      <DialogServerCreated
        modalIsVisible={newModalIsVisible}
        handleClose={handleClose}
        userLogo={projectsList && projectsList[projectsList.length - 1].logo_url}
      />

      <Header variant='h4'>
        It's coming!
      </Header>

      <SetupLoaderView
        onSuccessClick={handleSuccessClick}
        step={openedServerActions ? openedServerActions.current_step : openedServer.current_step}
        maxSteps={openedServerActions ? openedServerActions.total_steps : openedServer.total_steps}
        message={openedServerActions
          ? openedServerActions.current_step_message
          : openedServer.current_step_message
        }
      />
    </Step>
  )
}

LoaderView.propTypes = {
  data: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default LoaderView
