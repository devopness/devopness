import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import last from 'lodash/last'
import StepManager from 'app/components/core/MultiStepForm/StepManager'

import { useServers } from 'app/redux/servers'

import SelectProviderStep from './SelectProvider'
import ServerSpecsStep from './ServerSpecs'
import ConfirmationStep from './Confirmation'
import WaitStep from './WaitDeploy'
import ServerInfoStep from './ServerInfo'
import CodeViewStep from './CodeView'

const steps = [
  ServerInfoStep,
  SelectProviderStep,
  ServerSpecsStep,
  ConfirmationStep,
  CodeViewStep,
  WaitStep,
]

const StepperContainer = () => {
  const [data, setData] = useState({})
  const [skipTo, setSkipTo] = useState(undefined)
  const [isClosed, setIsClosed] = useState(true)
  const { fetchServersByProjectId, openedServer, selectOpenedServer, servers } = useServers()

  const addData = newData => setData({
    ...data,
    ...newData,
  })

  const setSkipStep = () => {
    if (openedServer.status === 'pending') {
      setSkipTo({ step: 4 })
    }
    if (openedServer.status === 'in-progress') {
      setSkipTo({ step: 5 })
    }
  }

  // Set opened server for configure cases
  useEffect(() => {
    const path = last(location.pathname.split('/'))
    if (!isNaN(path) && path !== '') {
      servers.data && selectOpenedServer(parseInt(path))
    }
  }, [servers.data])

  useEffect(() => {
    openedServer && setSkipStep()
  }, [openedServer])
  console.log(skipTo)
  const handleDialogClose = () => fetchServersByProjectId() && setIsClosed(false)
  if (!isClosed) navigate('/project/')
  return (
    <StepManager
      withManager
      data={data}
      steps={steps}
      addData={addData}
      handleClose={() => handleDialogClose()}
      skipTo={skipTo}
    />
  )
}

export default StepperContainer
