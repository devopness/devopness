import React from 'react'
import { useForm } from 'react-hook-form'

import { navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'
import { useSSHKeys } from 'app/redux/ssh-keys'

import Input from 'app/components/core/InputNew'
import Button from 'app/components/core/Button'
import Textarea from 'app/components/core/Textarea'

import FormLayout from 'app/components/core/FormLayout'

import {
  Header,
  SubText,
  PurpleText,
  ControlContainer,
} from './styled'

const Form = (props) => {
  const { addSSHKeys } = useSSHKeys()
  const { openedProject } = useProjects()
  const { register, handleSubmit } = useForm()

  const onSubmit = data => {
    onSetData(data)
    navigate(`/projects/${openedProject.id}/ssh-keys/`)
  }

  const onSetData = (value) => {
    addSSHKeys(value)
  }

  return (
    <FormLayout>
      <Header>New SSH Key</Header>
      <SubText>
        Create a new <PurpleText>ssh-key</PurpleText> to be added in your servers!.
      </SubText>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          name='name'
          label='SSH key name'
          placeholder='Ex: MacBook'
          type='text'
          variant='outlined'
          inputref={register({ required: true })}
        />

        <Textarea
          label='Public Key SSH'
          placeholder='Add your public key'
          name='public_key'
          rows='10'
        />

        <ControlContainer>
          <Button type='submit'>
            Add key
          </Button>
        </ControlContainer>

      </form>
    </FormLayout>
  )
}

export default Form
