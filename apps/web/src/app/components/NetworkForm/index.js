import React, { useState } from 'react'
import { withFormik } from 'formik'
import { navigate } from '@reach/router'

import { useNetwork } from 'app/redux/network'
import { useProjects } from 'app/redux/projects'

import Input from 'app/components/core/Input'
import FormLayout from 'app/components/core/FormLayout'

import {
  propsToValues,
  hasError,
  isSubmitDisabled,
} from 'app/helpers/forms'

import { useWrappers } from 'app/helpers/redux'

import {
  Header,
  SubText,
  ControlContainer,
  Button,
} from './styled'

const ProcessesForm = (props) => {
  const { addNetworkRule, fetchNetworkRulesByProjectId } = useNetwork()
  const { openedProject } = useProjects()
  const onSubmit = ev => {
    ev.preventDefault()
    addNetworkRule({
      'name': name,
      'type': 'inbound',
      'protocol': 'any',
      'ip_address_from': ip,
      'ip_address_to': ip,
      'port_from': port,
      'port_to': port,
    })
    navigate(`/projects/${openedProject.id}/network/`)
    fetchNetworkRulesByProjectId()
  }

  const onCancel = (ev) => {
    ev.preventDefault()
    navigate(`/projects/${openedProject.id}/network/`)
  }

  const [name, setName] = useState()
  const [port, setPort] = useState()
  const [ip, setIp] = useState()

  return (

    <FormLayout>

      <form onSubmit={onSubmit}>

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
          value={name}
          hasError={hasError(props, 'name')}
          onChange={event => setName(event.target.value)}
          placeholder='ReactPHP'
        />

        <Input
          type='text'
          variant='outlined'
          name='port'
          label='Port'
          value={port}
          hasError={hasError(props, 'port')}
          onChange={event => setPort(event.target.value)}
          placeholder='1234'
        />

        <Input
          type='text'
          variant='outlined'
          name='ip'
          label='From IP Address (Optional)'
          value={ip}
          hasError={hasError(props, 'ip')}
          onChange={event => setIp(event.target.value)}
          placeholder='1234'

        />

        <ControlContainer>

          <Button onClick={onCancel}>
            CANCEL
          </Button>
          <Button type='submit' disabled={isSubmitDisabled(props)}>
            CONFIRM
          </Button>

        </ControlContainer>

      </form>
    </FormLayout>

  )
}

const mapPropsToValues = propsToValues
  .fromInitialState({
    ip: '',
    port: '',
    name: '',
  })

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    mapPropsToValues,
  }),
)(ProcessesForm)
