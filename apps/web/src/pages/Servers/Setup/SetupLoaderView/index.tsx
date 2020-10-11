import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useProjects } from '../../../../app/redux/projects'
import { useServers } from '../../../../app/redux/servers'

import DialogServerCreated from './DialogServerCreated'

import SetupLoader from './SetupLoader'

import { Text } from '../../../../components/Forms'

interface SetupLoaderViewProps {
  openedServerActions: SdkModels.Action;
}

const SetupLoaderView = (props: SetupLoaderViewProps) => {
  const [showModal, setShowModal] = useState(false)
  const [actionServers, setActionServers] = useState<SdkModels.ServerAction>({})

  const { openedProject, projectsList } = useProjects()
  const { openedServer, fetchServersByProjectId } = useServers()

  const handleDialogClose = () => {
    fetchServersByProjectId()
    setShowModal(false)

    navigate(`/projects/${openedProject.id}/`)
  }

  const handleSuccessClick = () => {
    setShowModal(true)
  }

  useEffect(() => {
    if (props.openedServerActions?.servers?.length) {
      const [firstServer] = props.openedServerActions?.servers
      setActionServers(firstServer)
    }
  }, [props.openedServerActions])

  return (<React.Fragment>
    <DialogServerCreated
      modalIsVisible={showModal}
      handleClose={handleDialogClose}
      userLogo={projectsList && projectsList[projectsList.length - 1].logo_url}
    />
    <Text
      title={`It's coming!`}
      subTitle='Please wait, your project will take off in a few moments...'
    />
    <SetupLoader
      onSuccessClick={handleSuccessClick}
      step={actionServers?.current_step || openedServer?.current_step}
      maxSteps={actionServers?.total_steps || openedServer?.total_steps}
      message={actionServers?.current_step_message || openedServer?.current_step_message}
    />
  </React.Fragment>)
}

export default SetupLoaderView;
