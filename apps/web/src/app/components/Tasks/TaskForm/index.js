import React, { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'

import { navigate } from '@reach/router'

import { useTasks } from 'app/redux/tasks'
import { useProjects } from 'app/redux/projects'
import { useFormError } from 'app/hooks/useFormError'

import SubMenu from 'app/components/core/SubMenu'
import Input from 'app/components/core/InputHook'
import Select from 'app/components/core/SelectHook'
import FormLayout from 'app/components/core/FormLayout'

import {
  Header,
  SubText,
  PurpleText,
  ControlContainer,
  Button
} from './styled'

const TaskForm = (props) => {
  const [userOptions, setUserOptions] = useState(undefined)
  const { register, handleSubmit, control, errors, setError } = useForm()

  const { openedProject } = useProjects()
  const { addTasks, resetTasksError, tasks } = useTasks()

  const { error, success } = tasks

  const getUserOptions = () =>
    openedProject.os_users.map((user) => ({
      label: user.name,
      value: user.name,
    }))

  const onSubmit = data => {
    addTasks({
      'command': data?.command,
      'pattern': data?.pattern?.value,
      'run_as_user': data?.run_as_user?.value,
      'auto_generated': false
    })
  }

  useFormError(error, setError, resetTasksError)

  useEffect(() => {
    if (success) {
      navigate(`/projects/${openedProject.id}/tasks/`)
    }
  }, [error, success])

  const onCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/tasks/`)
  }

  const serversOptions = [{
    label: 'All Servers',
    value: 'All Servers'
  }]

  const frequencyOptions = [
    {
      label: 'Every Minute',
      value: '* * * * *'
    },
    {
      label: 'Hourly',
      value: '0 * * * *'
    },
    {
      label: 'Nightly',
      value: '0 0 * * *'
    },
    {
      label: 'Weekly',
      value: '0 0 * * 0'
    },
    {
      label: 'Monthly',
      value: '0 0 1 * *'
    },
  ]

  useEffect(() => {
    openedProject &&
      openedProject.os_users &&
      setUserOptions(getUserOptions())
  }, [openedProject])
  const menu = {
    titles: ['New Task'],
    buttons: []
  }
  return (
    <>
      <SubMenu menu={menu} />
      <FormLayout>
        <form onSubmit={handleSubmit(onSubmit)}>

          <Header>New scheduled tasks</Header>
          <SubText>
            Schedule all the tasks you need to perform.
            We have several patterns avaiable, or if you prefer
            to insert a customized <PurpleText>CRON programming</PurpleText>, fell free.
          </SubText>

          <Input
            name='command'
            type='text'
            label='Command'
            variant='outlined'
            placeholder='echo devopness rocks! '
            error={errors?.command}
            inputref={register({ required: true })}
          />

          {userOptions &&
            <Controller
              as={<Select />}
              name='run_as_user'
              label='User'
              control={control}
              options={userOptions}
              error={errors?.run_as_user}
              rules={{ required: true }}

            />
          }

          <Controller
            as={<Select />}
            name='pattern'
            label='Frequency'
            control={control}
            options={frequencyOptions}
            error={errors?.pattern}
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

export default TaskForm
