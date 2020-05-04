import React, { useEffect, useState } from 'react'

import { useForm, Controller } from 'react-hook-form'
import { navigate } from '@reach/router'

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
  DotWrapper,
  Dot
} from './styled'

const EnvironmentForm = (props) => {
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
    addEnvironment,
    resetEnvironmentError,
    fetchEnvironmentsByProjectId
  } = useEnvironments()

  const { success, error } = environments

  useFormError(error, setError, resetEnvironmentError)

  if (errors.type) {
    errors.type.message = '*You need to select this field'
  }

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
    const { name, type } = data
    addEnvironment({
      'name': name,
      'type': type.value,
    })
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
          <Header>Create a new environment</Header>
          <SubText>
            An Environment seeks to organize relationships within its
            project, to put it into operation in different configurations.
          </SubText>

          <Controller
            as={<Select />}
            name='type'
            label='Type'
            placeholder='Select your type'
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
              { createLoading ? 'CREATING' : 'CREATE' }
              { createLoading
                ? <DotWrapper>
                  <Dot delay='0s' />
                  <Dot delay='.1s' />
                  <Dot delay='.2s' />
                </DotWrapper>
                : <></>}
            </Button>
          </ControlContainer>
        </form>
      </FormLayout>
    </>
  )
}
export default EnvironmentForm
