import React, { useEffect, useState, Fragment, useMemo } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { preloadVideos } from '../../../../app/helpers/preload'

import { useProjects } from '../../../../app/redux/projects'
import { useServers } from '../../../../redux/servers'
import { useActions } from '../../../../app/redux/actions'

import DialogServerCreated from './DialogServerCreated'

import SetupLoader from './SetupLoader'

import { Text } from '../../../../components/Forms'

const SetupLoaderView = () => {
  const [showModal, setShowModal] = useState(false)
  const [actionServers, setActionServers] = useState<SdkModels.ServerAction>({})

  const { openedProject, projectsList } = useProjects()
  const { openedServer, fetchServersByProjectId } = useServers()
  const { openedAction } = useActions()

  const redirectToProject = () => {
    fetchServersByProjectId()
    navigate(`/projects/${openedProject.id}/`)
  }

  const handleDialogClose = () => {
    setShowModal(false)
    redirectToProject()
  }

  const handleCompletedClick = () => {
    if (openedServer.data?.blueprint?.validate_web_public_access) {
      setShowModal(true)
    } else {
      redirectToProject()
    }
  }

  useEffect(() => {
    const actionData: SdkModels.Action = openedAction.data
    if (actionData && actionData?.servers) {
      const [firstServer] = actionData?.servers
      setActionServers(firstServer)
    }
  }, [openedAction.data])

  useEffect(() => {
    preloadVideos()
  }, [])

  const userLogo = projectsList && projectsList[projectsList.length - 1].logo_url

  const reativeSetupLoader = useMemo(() => {
    const stepName = actionServers?.current_step?.name
    const orderStepLoad = `Step ${actionServers?.current_step?.order} of ${actionServers?.total_steps}`

    return (<SetupLoader
      onCompletedStepsClick={handleCompletedClick}
      step={actionServers?.current_step?.order}
      maxSteps={actionServers?.total_steps}
      message={stepName}
      stepsDescription={orderStepLoad}
    />)
  }, [actionServers])

  return (<Fragment>
    <DialogServerCreated
      modalIsVisible={showModal}
      handleClose={handleDialogClose}
      userLogo={userLogo}
    />
    <Text
      title={`It's coming!`}
      subTitle='Please wait, your project will take off in a few moments...'
    />
    {reativeSetupLoader}
  </Fragment>)
}

export default SetupLoaderView;
