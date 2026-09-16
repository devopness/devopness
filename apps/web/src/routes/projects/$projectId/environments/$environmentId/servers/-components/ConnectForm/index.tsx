import React from 'react'
import {
  Container,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Analytics } from 'src/helpers/Analytics'
import useServer, { useServerCommands } from 'src/services/hooks/server'
import { int } from 'src/utils/int'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import { ConnectStep } from './ConnectStep'

interface ConnectFormProps {
  projectId: string | number
  environmentId: string | number
  serverId: string | number
}

function ConnectForm({ projectId, environmentId, serverId }: ConnectFormProps) {
  const navigate = useNavigate()
  const { data: server, isLoading: isServerLoading } = useServer(int(serverId))
  const { data: commands, isLoading: isCommandsLoading } = useServerCommands({
    serverId: int(serverId),
  })
  const useFormMethods = useForm({
    mode: 'onBlur',
  })

  const onCancel = () => {
    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/servers`,
    })
  }

  /**
   * If the server has a last_action, we need to redirect to the action page
   * This is to avoid showing the connect page after the server has been connected
   */
  if (isDefined(server?.last_action)) {
    Analytics.trackActionEvent('Server Connect Successful', {
      id: server.id,
    })

    return <Redirect to={`/actions/${server.last_action.id}`} />
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Connect',
      component: (
        <ConnectStep
          connectCommand={commands?.connect_command}
          ipAddress={server?.ip_address}
        />
      ),
      validateFields: [],
    },
  ]

  const isLoading = isServerLoading || isCommandsLoading

  if (isLoading) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          onCancel={onCancel}
          steppersData={steppers}
          waitingMode
        />
      </FormProvider>
    </Container>
  )
}

export { ConnectForm }
export type { ConnectFormProps }
