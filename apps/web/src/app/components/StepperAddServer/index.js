import React, { useState } from 'react'
import { navigate } from '@reach/router'

import StepManager from 'app/components/core/MultiStepForm/StepManager'

import { useServers } from 'app/redux/servers'
import { useActions } from 'app/redux/actions'

import SelectProviderStep from './SelectProvider'
import ServerSpecsStep from './ServerSpecs'
import ConfirmationStep from './Confirmation'
import WaitStep from './WaitDeploy'
import ServerInfoStep from './ServerInfo'

const steps = [
  ServerInfoStep,
  SelectProviderStep,
  ServerSpecsStep,
  ConfirmationStep,
  WaitStep,
]

const StepperContainer = () => {
  const [data, setData] = useState({})
  const [isClosed, setIsClosed] = useState(true)
  const { fetchServersByProjectId, resetOpenedServer } = useServers()
  const { hasPendingServer } = useActions()

  const shouldGoLastStep = () => (
    hasPendingServer
  )

  const addData = newData => setData({
    ...data,
    ...newData,
  })

  const handleDialogClose = () => resetOpenedServer() && fetchServersByProjectId() && setIsClosed(false)
  if (!isClosed) navigate('/project')
  return (
    <StepManager
      withManager
      data={data}
      steps={steps}
      addData={addData}
      handleClose={() => handleDialogClose()}
      shouldGoLastStep={shouldGoLastStep}
    />
  )
}

export default StepperContainer
