import React, { useEffect, useState, useMemo } from 'react'
import { find } from 'lodash'
import { navigate, useParams } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider, useFormContext } from 'react-hook-form'

import { useProjects } from '../../../app/redux/projects'
import { useServers } from '../../../redux/servers'
import { useActions } from '../../../app/redux/actions'

import { Container, Steppers } from '../../../components/Forms'

import InstructionStep from './InstructionStep'
import ConnectionStep from './ConnectionStep'
import SetupLoaderView from './SetupLoaderView'

interface SetupFormProps {
  connect_command: string;
}

const SetupForm = () => {
  const [setupLoader, setSetupLoader] = useState<boolean>(false)

  const { serverId } = useParams()
  const { openedProject } = useProjects()
  const {
    openedServer,
    fetchServerById,
    resetOpenedServerData,
    fetchConnectionCommand
  } = useServers()
  const {
    getActionsByResourceType,
    startPollingOpenedAction,
    stopPollingOpenedAction,
    resetOpenedAction,
    openedAction
  } = useActions()

  const useFormMethods = useForm<SetupFormProps>({ mode: 'onBlur' })

  const openedServerAction: SdkModels.Action = openedAction.data

  const filterAction = (action: SdkModels.Action) => {
    if (action?.servers) {
      const [server]: SdkModels.ServerAction[] = action.servers

      return server?.server_id === openedServer.data?.id
    }
    return false
  }

  const openedServerActions = find(getActionsByResourceType('server'), filterAction)

  const onCancel = () => {
    navigate(`/projects/${openedProject.data?.id}/servers/`)
  }

  const handleSetupLoader = (server: SdkModels.ServerAction) => {
    const { InProgress, Completed } = SdkModels.ActionStatus
    const statusOfSetupLoader = [InProgress, Completed]

    if (server.status && statusOfSetupLoader.includes(server.status)) {
      setSetupLoader(true)
    } else {
      setSetupLoader(false)
    }
  }

  const handleGetActionById = () => {
    if (Array.isArray(openedServerActions?.servers)) {
      const [server] = openedServerActions?.servers
      server?.current_step?.action_id && startPollingOpenedAction(server?.current_step?.action_id)
    }
  }

  useEffect(() => {
    if (openedServerAction && Array.isArray(openedServerAction?.servers)) {
      const [server] = openedServerAction?.servers
      server && handleSetupLoader(server)
    }
  }, [openedServerAction])

  useEffect(() => {
    if (openedServerActions) {
      const { Completed } = SdkModels.ActionStatus
      const actionCompleted = openedServerActions.status === Completed

      if (openedAction.isPolling && actionCompleted) {
        const actionIdCompled = openedAction.data?.status === Completed
        actionIdCompled && stopPollingOpenedAction()
      } else if (!openedAction.isPolling && !actionCompleted) {
        handleGetActionById()
      }
    }
  }, [openedServerActions])

  useEffect(() => {
    const server: SdkModels.Server | null = openedServer.data

    if (server && !openedServer.connect_command) {
      fetchConnectionCommand(server.id)
    }
  }, [openedServer.data, openedServer.connect_command])

  useEffect(() => {
    fetchServerById(serverId)

    return () => {
      stopPollingOpenedAction()
      resetOpenedAction()
      resetOpenedServerData()
    }
  }, [])

  const steppers = [
    {
      label: 'Instruction',
      component: <InstructionStep />,
      fieldsRequired: []
    },
    {
      label: 'Connection',
      component: <ConnectionStep
        connectCommand={openedServer.connect_command}
        useFormContext={useFormContext}
        ip_address={openedServer.data?.ip_address}
      />,
      fieldsRequired: []
    },
  ]

  return (
    <Container noTopMargin>
      {
        setupLoader
          ? <SetupLoaderView />
          : <FormProvider {...useFormMethods}>
            <Steppers
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onCancel={() => onCancel()}
              waitingMode
            />
          </FormProvider>
      }
    </Container>
  )
}

export default React.memo(SetupForm)
