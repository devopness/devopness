import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { navigate } from '@reach/router'
import SubMenu from 'app/components/core/SubMenu'

import { useProjects } from 'app/redux/projects'
import { useSSHKeys } from 'app/redux/ssh-keys'

import { useFormError } from 'app/hooks/useFormError'

import Input from 'app/components/core/InputHook'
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
  const { addSSHKeys, sshKeys, resetSSHKeysError } = useSSHKeys()
  const { openedProject } = useProjects()
  const { register, handleSubmit, errors, setError } = useForm()
  const { success, error } = sshKeys

  const onSubmit = data => {
    addSSHKeys(data)
  }

  const onCancel = ev => {
    ev.preventDefault()
    navigate(`/projects/${openedProject.id}/ssh-keys/`)
  }

  useFormError(error, setError, resetSSHKeysError)

  useEffect(() => {
    success && navigate(`/projects/${openedProject.id}/ssh-keys/`)
  }, [success])
  const menu = {
    titles: ['New SSH Key'],
    buttons: []
  }
  return (
    <>
      <SubMenu menu={menu} />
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
            error={errors?.name}
            inputref={register({ required: true })}
          />

          <Textarea
            label='Public Key SSH'
            placeholder='Add your public key'
            name='public_key'
            type='text'
            variant='outlined'
            rows='10'
            error={errors?.public_key}
            inputref={register({ required: true })}
          />

          <ControlContainer>
            <Button onClick={onCancel}>
              CANCEL
            </Button>
            <Button type='submit'>
              Add key
            </Button>
          </ControlContainer>

        </form>
      </FormLayout>
    </>
  )
}

export default Form
