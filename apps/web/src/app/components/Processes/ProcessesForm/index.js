import React, { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'

import { navigate } from '@reach/router'

import { useProcesses } from 'app/redux/processes'
import { useProjects } from 'app/redux/projects'

import Input from 'app/components/core/InputNew'
import Select from 'app/components/core/SelectNew'
import NumberSelect from 'app/components/core/NumberSelectNew'
import FormLayout from 'app/components/core/FormLayout'

import {
  isSubmitDisabled,
} from 'app/helpers/forms'

import {
  Header,
  SubText,
  PurpleText,
  ControlContainer,
  Button,
  Row,
} from './styled'

const ProcessesForm = (props) => {
  const { addProcess, processes } = useProcesses()
  const { openedProject } = useProjects()
  const [userOptions, setUserOptions] = useState([])
  const [numberSelectValue, setNumberSelectValue] = useState(1)
  const { register, handleSubmit, control } = useForm()
  const { success } = processes

  const onSubmit = data => {
    addProcess({
      'command': data.command,
      'name': data.name,
      'run_as_user': data.user.value,
      'process_count': numberSelectValue,
      'auto_generated': false,
      'working_directory': data.directory,
    })
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/processes/`)
  }

  const serversOptions = [{
    label: 'All Servers',
    value: 'All Servers'
  }]

  const getUserOptions = () =>
    openedProject.os_users.map((user) => ({
      label: user.name,
      value: user.name,
    }))

  useEffect(() => {
    openedProject &&
      openedProject.os_users &&
      setUserOptions(getUserOptions())
  }, [openedProject])

  useEffect(() => {
    success && navigate(`/projects/${openedProject.id}/processes/`)
  }, [success])
  return (
    <FormLayout>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Header>New background process</Header>
        <SubText>
          When creating a <PurpleText>daemon</PurpleText>, Devopness will configure Supervisor to
          make sure the script stays running. For instance, you could start a daemon to keep a
          <PurpleText>ReactPHP</PurpleText> application running.
        </SubText>

        <Input
          name='name'
          type='text'
          label='Process Name'
          variant='outlined'
          placeholder='Name your process'
          inputref={register({ required: true })}

        />

        <Input
          type='text'
          variant='outlined'
          name='command'
          label='Command'
          placeholder='php artisan horizon'
          inputref={register({ required: true })}
        />

        <Controller
          as={<Select />}
          name='user'
          label='User'
          control={control}
          options={userOptions}
        />

        <Input
          type='text'
          variant='outlined'
          name='directory'
          label='Directory'
          placeholder='/app'
          inputref={register({ required: true })}
        />

        <Row>

          <NumberSelect
            min={0}
            max={99}
            label='Processes'
            value={numberSelectValue}
            onChange={setNumberSelectValue}
            typing={false}
            inputref={register({ required: true })}
          />

          <Controller
            as={<Select />}
            name='server'
            label='Servers'
            value={serversOptions[0]}
            defaultValue={serversOptions[0]}
            options={serversOptions}
            control={control}
          />
        </Row>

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

export default ProcessesForm
