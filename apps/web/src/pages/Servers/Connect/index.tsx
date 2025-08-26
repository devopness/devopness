import React from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { useParams } from '@reach/router'

import { ConnectStep } from './ConnectStep'
import { Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { Analytics } from 'src/helpers/Analytics'
import useLocation from 'src/hooks/useLocation'
import useServer, { useServerCommands } from 'src/services/hooks/server'
import { int } from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type ConnectServerParams = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'serverId'
>

function ConnectServer() {
  const params = useParams<ConnectServerParams>()
  const { navigate } = useLocation()
  const { data: server, isLoading: isServerLoading } = useServer(
    int(params.serverId)
  )
  const { data: commands, isLoading: isCommandsLoading } = useServerCommands({
    serverId: int(params.serverId),
  })
  const useFormMethods = useForm({
    mode: 'onBlur',
  })

  const onCancel = () => {
    navigate(
      joinPaths([
        '/',
        'projects',
        params.projectId as ':projectId',
        'environments',
        params.environmentId as ':environmentId',
        'servers',
      ])
    )
  }

  /**
   * If the server has a last_action, we need to redirect to the action page
   * This is to avoid showing the connect page after the server has been connected
   */
  if (isDefined(server?.last_action)) {
    Analytics.trackActionEvent('Server Connect Successful', {
      id: server.id,
    })

    return (
      <Redirect
        to={joinPaths([
          '/',
          'actions',
          String(server.last_action.id) as ':actionId',
        ])}
      />
    )
  }

  const steppers: StepperDataProps<{}>[] = [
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
        <Loading />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          onCancel={onCancel}
          steppersData={steppers}
          useFormMethods={useFormMethods}
          waitingMode
        />
      </FormProvider>
    </Container>
  )
}

export default ConnectServer
