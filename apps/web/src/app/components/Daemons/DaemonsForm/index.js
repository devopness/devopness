import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import { useForm, Controller } from 'react-hook-form'

import { useDaemons } from 'app/redux/daemons'
import { useProjects } from 'app/redux/projects'

import { useFormError } from 'app/hooks/useFormError'

import { isSubmitDisabled } from 'app/helpers/forms'

import {
  Input,
  Label
} from '../../../../components/Forms'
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

const DaemonsForm = (props) => {
  const { openedProject } = useProjects()
  const [userOptions, setUserOptions] = useState([])
  const { register, handleSubmit, control, errors, setError, setValue } = useForm()
  const { addDaemons, daemons, resetDaemonsError } = useDaemons()
  const { success, error } = daemons

  useFormError(error, setError, resetDaemonsError)

  const onSubmit = data => {
    addDaemons({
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
    navigate(`/projects/${openedProject.id}/daemons/`)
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
    success && navigate(`/projects/${openedProject.id}/daemons/`)
  }, [success])

  useEffect(() => { setValue([{ process_count: 1 }]) }, [])

  return (
    <>
      <FormLayout>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Header>New Daemons</Header>
          <SubText>
            When creating a <PurpleText>daemon</PurpleText>, Devopness will configure Supervisor to
            make sure the script stays running. For instance, you could start a daemon to keep a
            <PurpleText>ReactPHP</PurpleText> application running.
          </SubText>

          <Label value='Daemon Name' />
          <Input
            name='name'
            type='text'
            variant='outlined'
            placeholder='Name your daemon'
            error={errors?.name}
            inputref={register({ required: true })}

          />

          <Label value='Command' />
          <Input
            type='text'
            variant='outlined'
            name='command'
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

          <Label value='Directory' />
          <Input
            type='text'
            variant='outlined'
            name='working_directory'
            placeholder='/app'
            error={errors?.working_directory}
            inputref={register({ required: true })}
          />

          <Row>
            <Controller
              as={<NumberSelect />}
              min={1}
              max={99}
              label='Daemons'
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

export default DaemonsForm
