import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useProjects } from '../../../../app/redux/projects'
import { useServers } from '../../../../redux/servers'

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
  const { fetchServersByProjectId } = useServers()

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

  const stepName = actionServers?.current_step?.name
  const orderStepLoad = `Step ${actionServers?.current_step?.order} of ${actionServers?.total_steps}`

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
      step={actionServers?.current_step?.order}
      maxSteps={actionServers?.total_steps}
      message={stepName}
      stepsDescription={orderStepLoad}
    />
  </React.Fragment>)
}

export default SetupLoaderView;
