import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { navigate } from '@reach/router'

import { useNotifications } from 'app/hooks/notification'

import { parseFetchErrors } from 'app/helpers/forms'
import { useNetwork } from 'app/redux/network'
import { useProjects } from 'app/redux/projects'

import Input from 'app/components/core/InputHook'
import FormLayout from 'app/components/core/FormLayout'

import {
  Header,
  SubText,
  ControlContainer,
  Button,
} from './styled'

const NetworkForm = (props) => {
  const { openedProject } = useProjects()
  const { notifyWarning } = useNotifications()
  const { register, handleSubmit, errors } = useForm()
  const {
    addNetworkRule,
    fetchNetworkRulesByProjectId,
    network,
    resetNetworkRulesError,
  } = useNetwork()

  const { success, error } = network

  const onSubmit = (data) => {
    addNetworkRule({
      'name': data.name,
      'type': 'inbound',
      'protocol': 'any',
      'ip_address_from': data.ip,
      'ip_address_to': data.ip,
      'port_from': data.port,
      'port_to': data.port,
    })
  }

  const onCancel = () => navigate(`/projects/${openedProject.id}/network/`)

  useEffect(() => {
    if (error) {
      const errorMessages = parseFetchErrors(error)
      resetNetworkRulesError()
      errorMessages.map(message => notifyWarning(message))
    }
    if (success) {
      navigate(`/projects/${openedProject.id}/network/`)
      fetchNetworkRulesByProjectId()
    }
  }, [error, success])

  return (
    <FormLayout>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Header>New firewall rule</Header>
        <SubText>
          If you do not provide a "From IP Address", the specified port will be open to any IP
          address on the internet
        </SubText>

        <Input
          type='text'
          variant='outlined'
          name='name'
          label='Name'
          placeholder='ReactPHP'
          error={errors?.name}
          inputref={register({ required: true })}
        />

        <Input
          type='text'
          variant='outlined'
          name='port'
          label='Port'
          placeholder='8080'
          error={errors?.port}
          inputref={register({ required: true })}
        />

        <Input
          type='text'
          variant='outlined'
          name='ip'
          label='From IP Address (Optional)'
          placeholder='123.12.12.1'
          error={errors?.ip}
          inputref={register()}
        />

        <ControlContainer>
          <Button onClick={onCancel}>
            CANCEL
          </Button>
          <Button type='submit'>
            CONFIRM
          </Button>
        </ControlContainer>
      </form>
    </FormLayout>
  )
}
export default NetworkForm
