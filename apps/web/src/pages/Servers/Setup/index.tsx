import React, { useEffect, useState } from 'react'
import { navigate, useParams } from '@reach/router'
import { useForm, FormContext, useFormContext } from 'react-hook-form'
import { find } from 'lodash'

import { useProjects } from '../../../app/redux/projects'
import { useServers } from '../../../app/redux/servers'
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
  const { getFilteredActionsByResource } = useActions()
  const { openedProject } = useProjects()
  const {
    openedServer,
    fetchServerById,
    fetchServersByProjectId,
    resetOpenedServer,
    getConnectionCommand
  } = useServers()

  const useFormMethods = useForm<SetupFormProps>({ mode: 'onBlur' })

  const openedServerActions = find(
    getFilteredActionsByResource('server'),
    action => action.servers[0].server_id === openedServer.id
  )

  const handleSetupLoader = () => {
    if (['in-progress', 'pending', 'completed'].includes(openedServer?.status)) {
      if (['in-progress', 'completed'].includes(openedServerActions?.servers[0].status)) {
        setSetupLoader(true)
      } else if (!openedServerActions) {
        setSetupLoader(false)
      }
    }
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/servers/`)
  }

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
      />,
      fieldsRequired: []
    },
  ]

  useEffect(() => {
    if (openedServer?.status) {
      handleSetupLoader()
    }
  }, [openedServer, openedServerActions])

  useEffect(() => {
    const debouncer = setTimeout(() => {
      const shouldLoadConnectCommand = (
        !openedServer.connect_command &&
        openedServer.id
      )

      if (shouldLoadConnectCommand) {
        getConnectionCommand(openedServer.id)
      }
    }, 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [openedServer])

  useEffect(() => {
    resetOpenedServer()
    fetchServerById(serverId)
  }, [])

  return (
    <Container noTopMargin>
      {
        setupLoader
          ? <SetupLoaderView openedServerActions={openedServerActions} />
          : <FormContext {...useFormMethods}>
            <Steppers
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onCancel={() => onCancel()}
              waitingMode
            />
          </FormContext>
      }
    </Container>
  )
}

export default React.memo(SetupForm)
