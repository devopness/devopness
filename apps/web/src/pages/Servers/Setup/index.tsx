import React, { useEffect, useState } from 'react'
import { navigate, useParams } from '@reach/router'
import { useForm, FormProvider, useFormContext } from 'react-hook-form'
import { find } from 'lodash'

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
  const { getActionsByResourceType } = useActions()
  const { openedProject } = useProjects()
  const {
    openedServer,
    fetchServerById,
    resetOpenedServer,
    fetchConnectionCommand
  } = useServers()

  const useFormMethods = useForm<SetupFormProps>({ mode: 'onBlur' })

  const openedServerActions = find(
    getActionsByResourceType('server'),
    action => {
      const [firstServer] = action.servers
      return firstServer.server_id === openedServer.data?.id
    }
  )

  const handleSetupLoader = () => {
    if (['in-progress', 'completed'].includes(openedServerActions?.servers[0].status)) {
      setSetupLoader(true)
    } else if (!openedServerActions) {
      setSetupLoader(false)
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
    if (openedServer.data) {
      handleSetupLoader()
    }
  }, [openedServer.data, openedServerActions])

  useEffect(() => {
    const debouncer = setTimeout(() => {
      handleSetupLoader()
      if (!openedServer.connect_command && openedServer.data?.id) {
        fetchConnectionCommand(openedServer.data.id)
      }
    }, 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [
    openedServer.data,
    openedServer.connect_command
  ])

  useEffect(() => {
    fetchServerById(serverId)

    return () => {
      resetOpenedServer()
    }
  }, [])

  return (
    <Container noTopMargin>
      {
        setupLoader
          ? <SetupLoaderView openedServerActions={openedServerActions} />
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
