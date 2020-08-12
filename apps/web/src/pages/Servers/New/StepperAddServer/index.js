import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import find from 'lodash/find'

import StepManager from 'app/components/core/MultiStepForm/StepManager'

import { useServers } from 'app/redux/servers'
import { useProjects } from 'app/redux/projects'
import { useActions } from 'app/redux/actions'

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

  const { openedProject } = useProjects()
  const { getFilteredActionsByResource } = useActions()
  const {
    fetchServersByProjectId,
    openedServer,
    selectOpenedServer,
    servers,
    resetOpenedServer,
  } = useServers()

  const path = location.pathname.split('/')
  const serverInfo = path[path.length - 2]

  const openedServerActions = find(
    getFilteredActionsByResource('server'), action => action.server_id === openedServer.id
  )

  const addData = newData => setData({
    ...data,
    ...newData,
  })

  const setSkipStep = () => {
    if (openedServer?.status === 'pending') {
      setSkipTo({ step: 4 })
    }
    if (openedServer?.status === 'in-progress' || openedServerActions) {
      setSkipTo({ step: 5 })
    }
  }
  useEffect(() => {
    fetchServersByProjectId()
  }, [])

  // Set opened server for configure cases.
  // :serverInfo can be both a string === 'new' or a string === 'integer'
  useEffect(() => {
    if (!isNaN(serverInfo) && serverInfo !== 'new') {
      servers.data && selectOpenedServer(parseInt(serverInfo))
    } else {
      resetOpenedServer()
    }
  }, [servers.data])

  useEffect(() => {
    openedServer && setSkipStep()
  }, [openedServer, openedServerActions])

  const handleDialogClose = () => fetchServersByProjectId() && setIsClosed(false)
  if (!isClosed) navigate(`/projects/${openedProject.id}/`)
  return (
    <StepManager
      withManager
      data={data}
      serverInfo={serverInfo}
      steps={steps}
      addData={addData}
      handleClose={() => handleDialogClose()}
      skipTo={skipTo}
    />
  )
}

export default StepperContainer
