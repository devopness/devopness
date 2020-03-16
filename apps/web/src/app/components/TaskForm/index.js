import React, { useState, useEffect } from 'react'
import * as Yup from 'yup'
import { withFormik } from 'formik'

import { navigate } from '@reach/router'

import { useTasks } from 'app/redux/tasks'
import { useProjects } from 'app/redux/projects'

import Input from 'app/components/core/Input'
import Select from 'app/components/core/Select'
import FormLayout from 'app/components/core/FormLayout'

import {
  propsToValues,
  REQUIRED,
} from 'app/helpers/forms'

import { useWrappers } from 'app/helpers/redux'

import {
  Header,
  SubText,
  PurpleText,
  ControlContainer,
  Button
} from './styled'

const TaskForm = (props) => {
  const { addTasks } = useTasks()
  const { openedProject } = useProjects()
  console.log(openedProject.os_users)

  const getUserOptions = () =>
    openedProject.os_users.map((user) => ({
      label: user.name,
      value: user.name,
    })
    )

  const onSubmit = ev => {
    ev.preventDefault()
    addTasks({
      'command': command,
      'pattern': frequency.value,
      'run_as_user': user.value,
      'auto_generated': false
    })
    navigate(`/projects/${openedProject.id}/tasks/`)
  }

  const onCancel = (ev) => {
    ev.preventDefault()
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

  const [frequency, setFrequency] = useState('')
  const [command, setCommand] = useState('')
  const [user, setUser] = useState(null)
  const [userOptions, setUserOptions] = useState([])

  useEffect(() => {
    openedProject &&
      openedProject.os_users &&
      setUserOptions(getUserOptions())
  }, [openedProject])
  return (

    <FormLayout>

      <form onSubmit={onSubmit}>

        <Header>New scheduled tasks</Header>
        <SubText>
          Schedule all the tasks you need to perform.
          We have several patterns avaiable, or if you prefer
          to insert a customized <PurpleText>CRON programming</PurpleText>, fell free.
        </SubText>

        <Input
          type='text'
          variant='outlined'
          name='command'
          label='Command'
          value={command}
          onChange={event => setCommand(event.target.value)}
          placeholder='echo devopness rocks! '

        />

        <Select
          label='User'
          value={user}
          onChange={user => setUser(user)}

          options={userOptions}
        />

        <Select
          label='Frequency'
          value={frequency}
          onChange={frequency => setFrequency(frequency)}
          options={frequencyOptions}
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
          <Button type='submit'>
            CONFIRM
          </Button>

        </ControlContainer>

      </form>
    </FormLayout>

  )
}

const validationSchema = Yup.object()
  .shape({
    command: Yup.string().required(REQUIRED),
  })

const mapPropsToValues = propsToValues
  .fromInitialState({
    command: '',
  })

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    validationSchema,
    mapPropsToValues,
  }),
)(TaskForm)
