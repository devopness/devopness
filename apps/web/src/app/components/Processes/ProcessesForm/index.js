import React, { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'

import { navigate } from '@reach/router'

import { useProcesses } from 'app/redux/processes'
import { useProjects } from 'app/redux/projects'

import { useNotifications } from 'app/hooks/notification'
import {
  parseFetchErrors,
  isSubmitDisabled,
} from 'app/helpers/forms'

import Input from 'app/components/core/InputHook'
import Select from 'app/components/core/SelectHook'
import NumberSelect from 'app/components/core/NumberSelectHook'
import FormLayout from 'app/components/core/FormLayout'

import {
  Header,
  SubText,
  PurpleText,
  ControlContainer,
  Button,
  Row,
} from './styled'

const ProcessesForm = (props) => {
  const { openedProject } = useProjects()
  const [userOptions, setUserOptions] = useState([])
  const { register, handleSubmit, control, errors } = useForm()
  const [numberSelectValue, setNumberSelectValue] = useState(1)
  const { addProcess, processes, resetProcessesError } = useProcesses()
  const { notifyWarning } = useNotifications()
  const { success, error } = processes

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
    if (error) {
      const errorMessages = parseFetchErrors(error)
      resetProcessesError()
      errorMessages.map(message => notifyWarning(message))
    }
    if (success) {
      navigate(`/projects/${openedProject.id}/processes/`)
    }
  }, [error, success])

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
          error={errors?.name}
          inputref={register({ required: true })}

        />

        <Input
          type='text'
          variant='outlined'
          name='command'
          label='Command'
          placeholder='php artisan horizon'
          error={errors?.command}
          inputref={register({ required: true })}
        />

        <Controller
          as={<Select />}
          name='user'
          label='User'
          control={control}
          options={userOptions}
          error={errors?.user}
          rules={{ required: true }}
        />

        <Input
          type='text'
          variant='outlined'
          name='directory'
          label='Directory'
          placeholder='/app'
          error={errors?.directory}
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
            error={errors?.server}
            rules={{ required: true }}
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
