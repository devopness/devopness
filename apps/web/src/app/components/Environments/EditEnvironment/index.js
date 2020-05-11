import React, { useEffect, useState } from 'react'

import { useForm, Controller } from 'react-hook-form'
import { navigate } from '@reach/router'
import { getColor } from 'app/helpers/theme'

import { useFormError } from 'app/hooks/useFormError'

import { useEnvironments } from 'app/redux/environments'
import { useProjects } from 'app/redux/projects'

import Select from 'app/components/core/SelectHook'
import Input from 'app/components/core/InputHook'
import FormLayout from 'app/components/core/FormLayout'

import {
  Header,
  SubText,
  ControlContainer,
  Button,
  BubbleLoaders,
} from './styled'

const EditEnvironment = (props) => {
  const [createLoading, setCreateLoading] = useState(false)
  const { openedProject } = useProjects()

  const {
    register,
    handleSubmit,
    errors,
    setError,
    control
  } = useForm()

  const {
    environments,
    resetEnvironmentError,
    fetchEnvironmentsByProjectId,
  } = useEnvironments()

  const { success, error } = environments

  useFormError(error, setError, resetEnvironmentError)

  const typeOptions = [
    {
      label: 'Testing',
      value: 'testing',
    }, {
      label: 'Staging',
      value: 'staging',
    }, {
      label: 'Production',
      value: 'production',
    },
  ]

  const onSubmit = (data) => {
    setCreateLoading(true)
  }

  const onCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/environments/`)
  }

  useEffect(() => {
    if (success) {
      navigate(`/projects/${openedProject.id}/environments/`)
      fetchEnvironmentsByProjectId()
    }
    setCreateLoading(false)
  }, [error, success])

  return (
    <>
      <FormLayout>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Header>Do you want to edit your environment?</Header>
          <SubText>
            Below the possible fields for editing the environment:
          </SubText>

          <Controller
            as={<Select />}
            name='type'
            label='Type'
            control={control}
            options={typeOptions}
            error={errors?.type}
            rules={{ required: true }}
          />

          <Input
            type='text'
            variant='outlined'
            name='name'
            label='Name'
            placeholder='Environment name'
            error={errors?.name}
            inputref={register({ required: true })}
          />

          <ControlContainer>
            <Button
              createLoading={createLoading}
              onClick={onCancel}
              borderOpacity={0.8}
              color={'primary'}
              background={'transparent'}
              variant={'outlined'}
            >
              CANCEL
            </Button>
            <Button
              createLoading={createLoading}
              type='submit'
              borderOpacity={0.8}
              color={'white'}
              background={'primary'}
              variant={'outlined'}
            >
              { createLoading ? 'CONFIRMING' : 'CONFIRM' }
              { createLoading && <BubbleLoaders color={getColor('secondaryVariant')} size={3} />}
            </Button>
          </ControlContainer>
        </form>
      </FormLayout>
    </>
  )
}

export default EditEnvironment
