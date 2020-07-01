import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { navigate } from '@reach/router'

import { useFormError } from 'app/hooks/useFormError'

import { useNetwork } from 'app/redux/network'
import { useProjects } from 'app/redux/projects'

import {
  Input,
  Label
} from '../../../../components/Forms'
import FormLayout from 'app/components/core/FormLayout'

import {
  Header,
  SubText,
  ControlContainer,
  Button,
} from './styled'

const NetworkForm = (props) => {
  const { openedProject } = useProjects()
  const { register, handleSubmit, errors, setError } = useForm()
  const {
    addNetworkRule,
    fetchNetworkRulesByProjectId,
    network,
    resetNetworkRulesError,
  } = useNetwork()
  const { success, error } = network

  useFormError(error, setError, resetNetworkRulesError)

  const onSubmit = (data) => {
    addNetworkRule({
      'name': data.name,
      'type': 'inbound',
      'protocol': 'any',
      'ip_address_from': data.ip_address_to,
      'ip_address_to': data.ip_address_to,
      'port_from': data.port_from,
      'port_to': data.port_from,
    })
  }
  const onCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/network/`)
  }

  useEffect(() => {
    if (success) {
      navigate(`/projects/${openedProject.id}/network/`)
      fetchNetworkRulesByProjectId()
    }
  }, [error, success])

  return (
    <>
      <FormLayout>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Header>New firewall rule</Header>
          <SubText>
            If you do not provide a "From IP Address", the specified port will be open to any IP
            address on the internet
          </SubText>

          <Label value='Name' />
          <Input
            type='text'
            variant='outlined'
            name='name'
            placeholder='ReactPHP'
            error={errors?.name}
            inputref={register({ required: true })}
          />

          <Label value='Port' />
          <Input
            type='text'
            variant='outlined'
            name='port_from'
            placeholder='8080'
            error={errors?.port_from}
            inputref={register({ required: true })}
          />

          <Label value='From IP Address (Optional)' />
          <Input
            type='text'
            variant='outlined'
            name='ip_address_to'
            placeholder='123.12.12.1'
            error={errors?.ip_address_to}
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
    </>
  )
}
export default NetworkForm
