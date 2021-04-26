import React, { useEffect } from 'react'
import { find } from 'lodash'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider, useFormContext } from 'react-hook-form'

import { useServers } from '../../../redux/servers'
import { useActions } from '../../../app/redux/actions'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'

import InstructionStep from './InstructionStep'
import ConnectionStep from './ConnectionStep'
import useLocation from 'src/hooks/useLocation'

interface SetupFormProps {
  connect_command: string
}

interface SetupProps {
  projectId: number
  environmentId: number
}

const SetupForm = ({ projectId, environmentId }: SetupProps) => {
  const { navigate } = useLocation()
  const { openedServer, fetchConnectionCommand } = useServers()
  const { getActionsByResourceType } = useActions()

  const useFormMethods = useForm<SetupFormProps>({ mode: 'onBlur' })

  const filterAction = (action: SdkModels.Action) => {
    const { InProgress, Pending } = SdkModels.ActionStatus
    const statusOfSetupLoader = [InProgress, Pending]

    if (statusOfSetupLoader.includes(action.status)) {
      const actionServers = action.servers || []
      if (actionServers.length > 0 && openedServer.data !== null) {
        return actionServers[0].server_id === openedServer.data.id
      }
    }
    return false
  }

  const openedServerAction: SdkModels.Action = find(
    getActionsByResourceType('server'),
    filterAction
  )

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/servers/`)
  }

  const handleRedirectToActionViewer = (action: SdkModels.Action) => {
    const { InProgress, Completed, Failed } = SdkModels.ActionStatus
    const statusOfSetupLoader = [InProgress, Completed, Failed]

    if (statusOfSetupLoader.includes(action.status)) {
      navigate(`/actions/${action.id}/`)
    }
  }

  useEffect(() => {
    if (openedServer.data !== null && openedServer.connect_command === null) {
      fetchConnectionCommand(openedServer.data.id)
    }
  }, [openedServer.connect_command])

  useEffect(() => {
    if (openedServerAction) {
      handleRedirectToActionViewer(openedServerAction)
    }
  }, [openedServerAction])

  const steppers: StepperDataProps<SetupFormProps>[] = [
    {
      label: 'Instruction',
      component: <InstructionStep />,
      validateFields: [],
    },
    {
      label: 'Connection',
      component: (
        <ConnectionStep
          connectCommand={openedServer.connect_command}
          useFormContext={useFormContext}
          ip_address={
            openedServer.data !== null ? openedServer.data.ip_address : ''
          }
        />
      ),
      validateFields: ['connect_command'],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<SetupFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onCancel={onCancel}
          waitingMode
        />
      </FormProvider>
    </Container>
  )
}

export default SetupForm
