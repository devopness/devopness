import React, { useState } from 'react'
import { withFormik } from 'formik'

import { navigate } from '@reach/router'

import { useProcesses } from 'app/redux/processes'
import { useProjects } from 'app/redux/projects'

import Input from 'app/components/core/Input'
import Select from 'app/components/core/Select'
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
  PurpleText,
  ControlContainer,
  Button
} from './styled'

const ProcessesForm = (props) => {
  const { addProcess } = useProcesses()
  const { openedProject } = useProjects()

  const onSubmit = ev => {
    ev.preventDefault()
    addProcess({
      'command': command,
      'name': name,
      'run_as_user': user.value,
      'process_count': 1,
      'auto_generated': false,
      'working_directory': directory,
    })
    navigate(`/projects/${openedProject.id}/processes`)
  }

  const onCancel = (ev) => {
    ev.preventDefault()
    navigate(`/projects/${openedProject.id}/processes`)
  }

  const serversOptions = [{
    label: 'All Servers',
    value: 'All Servers'
  }]

  const userOptions = [{
    label: 'devopness',
    value: 'devopness'
  }]

  const processesOptions = [
    {
      label: '1',
      value: '1',
    },
    {
      label: '2',
      value: '2',
    },
    {
      label: '3',
      value: '3',
    },
    {
      label: '4',
      value: '4',
    },
    {
      label: '5',
      value: '5',
    },
  ]

  const [command, setCommand] = useState()
  const [name, setName] = useState()
  const [directory, setdirectory] = useState()
  const [user, setUser] = useState(userOptions[0])

  return (

    <FormLayout>

      <form onSubmit={onSubmit}>

        <Header>New background process</Header>
        <SubText>
          When creating a <PurpleText>daemon</PurpleText>, Devopness will configure Supervisor to
          make sure the script stays running. For instance, you could start a daemon to keep a
          <PurpleText>ReactPHP</PurpleText> application running.
        </SubText>

        <Input
          type='text'
          variant='outlined'
          name='name'
          label='Process Name'
          value={name}
          hasError={hasError(props, 'name')}
          onChange={event => setName(event.target.value)}
          placeholder='Name your process'

        />

        <Input
          type='text'
          variant='outlined'
          name='command'
          label='Command'
          value={command}
          hasError={hasError(props, 'command')}
          onChange={event => setCommand(event.target.value)}
          placeholder='php artisan horizon'

        />

        <Select
          label='User'
          value={userOptions[0]}
          onChange={user => setUser(user)}
          options={userOptions}
        />

        <Input
          type='text'
          variant='outlined'
          name='directory'
          label='Directory'
          value={directory}
          hasError={hasError(props, 'directory')}
          onChange={event => setdirectory(event.target.value)}
          placeholder='/app'

        />

        <Select
          label='Processes'
          value={processesOptions[0]}
          options={processesOptions}
        />

        <Select
          label='Servers'
          value={serversOptions[0]}
          options={serversOptions}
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
    directory: '',
    command: '',
    name: '',
  })

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    mapPropsToValues,
  }),
)(ProcessesForm)
