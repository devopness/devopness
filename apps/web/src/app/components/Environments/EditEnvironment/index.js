import React, { useEffect, useState } from 'react'

import { useForm, Controller } from 'react-hook-form'
import { navigate, useParams } from '@reach/router'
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
  const [isReactSelectLoad, setIsReactSelectLoad] = useState(true)
  const { environmentId } = useParams()
  const { openedProject } = useProjects()

  const {
    register,
    control,
    setValue,
    handleSubmit,
    errors,
    setError,
  } = useForm()

  const {
    environments,
    updateEnvironment,
    resetEnvironmentError,
    fetchEnvironmentsByProjectId,
    fetchEnvironmentsById,
    resetEnvironmentData,
  } = useEnvironments()

  const { success, error, data } = environments

  useFormError(error, setError, resetEnvironmentError)

  const optionsType = [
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

  const filterType = (type) => {
    const [filteredType] = optionsType.filter(typeArg => (typeArg.value === type))
    return filteredType
  }

  const setEnvironmentData = (environmentData) => {
    const [environment] = environmentData.filter(environment => (Number(environment.id) === Number(environmentId)))

    setIsReactSelectLoad(false)
    setValue('type', filterType(environment.type))
    setValue('name', environment.name)
  }

  const onSubmit = ({ type, name }) => {
    updateEnvironment({ id: environmentId, type: type.value, name })
    setCreateLoading(true)
  }

  const onCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/environments/`)
  }

  useEffect(() => {
    if (success) {
      resetEnvironmentData()
      fetchEnvironmentsByProjectId()
      navigate(`/projects/${openedProject.id}/environments/`)
    }

    setCreateLoading(false)
  }, [error, success])

  useEffect(() => {
    if (data === null) {
      fetchEnvironmentsById(environmentId)
    } else {
      setEnvironmentData(data)
    }
  }, [data])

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
            isLoading={isReactSelectLoad}
            options={optionsType}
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
              type='button'
              onClick={(event) => onCancel(event)}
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
              {createLoading ? 'CONFIRMING' : 'CONFIRM'}
              {createLoading && <BubbleLoaders color={getColor('secondaryVariant')} size={3} />}
            </Button>
          </ControlContainer>
        </form>
      </FormLayout>
    </>
  )
}

export default EditEnvironment
