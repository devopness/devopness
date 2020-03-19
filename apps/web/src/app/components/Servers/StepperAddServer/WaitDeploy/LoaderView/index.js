import React, { useState } from 'react'
import { navigate } from '@reach/router'
import PropTypes from 'prop-types'
import { last } from 'lodash'

import DialogServerCreated from 'app/components/Servers/DialogServerCreated'

import { useProjects } from 'app/redux/projects'
import { useActions } from 'app/redux/actions'
import { useApplications } from 'app/redux/applications'

import SetupLoaderView from '../SetupLoaderView'
import { Header, WaitDeployItem, Step } from '../../styled'

const LoaderView = (props) => {
  const [newModalIsVisible, SetNewModalIsVisible] = useState(false)
  const { openedProject, projectsList } = useProjects()
  const { getFilteredActionsByResource } = useActions()
  const { upsertApplication } = useApplications()

  const openedServerActions = last(getFilteredActionsByResource('server'))

  const handleSuccessClick = () => {
    upsertApplication({
      'name': 'default.app',
      'framework': 'laravel',
      'programming_language': 'php',
      'project_id': openedProject.id,
      'public_directory': '/public',
      'entrypoint': 'index.html',
    })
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
        step={openedServerActions.current_step}
        maxSteps={openedServerActions.total_steps}
        message={openedServerActions.current_step_message}
      />
    </Step>
  )
}

LoaderView.propTypes = {
  data: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default LoaderView
