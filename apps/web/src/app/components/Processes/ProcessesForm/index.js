import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import { useForm, Controller } from 'react-hook-form'

import { useProcesses } from 'app/redux/processes'
import { useProjects } from 'app/redux/projects'

import { useFormError } from 'app/hooks/useFormError'

import { isSubmitDisabled } from 'app/helpers/forms'

import SubMenu from 'app/components/core/SubMenu'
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
  const { register, handleSubmit, control, errors, setError, setValue } = useForm()
  const { addProcess, processes, resetProcessesError } = useProcesses()
  const { success, error } = processes

  useFormError(error, setError, resetProcessesError)

  const onSubmit = data => {
    addProcess({
      'command': data.command,
      'name': data.name,
      'run_as_user': data.run_as_user.value,
      'process_count': data.process_count,
      'auto_generated': false,
      'working_directory': data.working_directory,
    })
  }

  const onCancel = (event) => {
    event.preventDefault()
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

  useEffect(() => { setValue([{ process_count: 1 }]) }, [])
  const menu = {
    titles: ['New Background Process'],
    buttons: []
  }
  return (
    <>
      <SubMenu menu={menu} />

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
            name='run_as_user'
            label='User'
            control={control}
            options={userOptions}
            error={errors?.run_as_user}
            rules={{ required: true }}
          />

          <Input
            type='text'
            variant='outlined'
            name='working_directory'
            label='Directory'
            placeholder='/app'
            error={errors?.working_directory}
            inputref={register({ required: true })}
          />

          <Row>
            <Controller
              as={<NumberSelect />}
              min={1}
              max={99}
              label='Processes'
              typing={false}
              name='process_count'
              defaultValue={1}
              control={control}
              error={errors?.process_count}
              rules={{ required: true }}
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
    </>

  )
}

export default ProcessesForm
