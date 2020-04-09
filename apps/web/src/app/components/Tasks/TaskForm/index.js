import React, { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'

import { navigate } from '@reach/router'

import { useTasks } from 'app/redux/tasks'
import { useProjects } from 'app/redux/projects'
import { useNotifications } from 'app/hooks/notification'

import { parseFetchErrors } from 'app/helpers/forms'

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
  const { notifyWarning } = useNotifications()
  const [userOptions, setUserOptions] = useState(undefined)
  const { register, handleSubmit, control, errors } = useForm()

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
      'command': data.command,
      'pattern': data.frequency.value,
      'run_as_user': data.user.value,
      'auto_generated': false
    })
  }

  useEffect(() => {
    if (error) {
      const errorMessages = parseFetchErrors(error)
      resetTasksError()
      errorMessages.map(message => notifyWarning(message))
    }
    if (success) {
      navigate(`/projects/${openedProject.id}/tasks/`)
    }
  }, [error, success])

  const onCancel = () => {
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

  return (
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
            name='user'
            label='User'
            control={control}
            options={userOptions}
            error={errors?.user}
            rules={{ required: true }}
          />
        }

        <Controller
          as={<Select />}
          name='frequency'
          label='Frequency'
          control={control}
          options={frequencyOptions}
          error={errors?.frequency}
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

  )
}

export default TaskForm
