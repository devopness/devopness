import React, { useEffect, useState } from 'react'

import { useForm, Controller } from 'react-hook-form'
import { navigate, useParams } from '@reach/router'

import { useFormError } from 'app/hooks/useFormError'

import { useEnvironments } from 'app/redux/environments'
import { useProjects } from 'app/redux/projects'

import {
  Label,
  Input,
  Select,
  Text,
  Container,
  Button
} from '../../../components/Forms'

import {
  GridButtons,
  BackButton,
  ConfirmButton,
} from './styled'

const EditEnvironment = (props) => {
  const [environment, setEnvironment] = useState({ name: '', type: '' })
  const [loading, setLoading] = useState(false)
  const [changedValues, setChangedValues] = useState(false)

  const { environmentId } = useParams()
  const { openedProject } = useProjects()

  const {
    setValue,
    setError,
    register,
    handleSubmit,
    watch,
    control,
    errors,
  } = useForm()

  const {
    environments,
    openedEnvironment,
    updateEnvironment,
    resetEnvironmentError,
    fetchEnvironmentsByProjectId,
    fetchEnvironmentsById,
    resetEnvironmentData,
  } = useEnvironments()

  const { success, error } = environments
  const { data } = openedEnvironment

  useFormError(error, setError, resetEnvironmentError)

  const onSubmit = ({ type, name }) => {
    updateEnvironment({ id: environmentId, type: type.value, name })
    setLoading(true)
  }

  const onCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/environments/`)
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

  const filterType = (type) => {
    const [filteredType] = typeOptions.filter(typeArg => (typeArg.value === type))
    return filteredType
  }

  const watchAllFields = watch()

  useEffect(() => {
    const elementValue = {
      select: false,
      input: false
    }

    if (watchAllFields.name || watchAllFields.type) {
      elementValue.select = watchAllFields.type.value !== data.type
      elementValue.input = watchAllFields.name !== data.name
    }

    setChangedValues(elementValue.select || elementValue.input)
  }, [watchAllFields.name, watchAllFields.type])

  useEffect(() => {
    if (success) {
      resetEnvironmentData()
      fetchEnvironmentsByProjectId()
      navigate(`/projects/${openedProject.id}/environments/`)
    }

    setLoading(false)
  }, [error, success])

  useEffect(() => {
    if (data !== null) {
      const { name, type } = data

      setEnvironment({ name, type })
      setValue('type', filterType(type))
      setValue('name', name)
    }
  }, [data])

  useEffect(() => {
    fetchEnvironmentsById(environmentId)
  }, [])

  return (
    <>
      <Container noLine>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Text
            title={`Edit Environment: ${environment.name}`}
            subTitle={`
              With Devopness, you can organize project resources
              by as many environments as you wish, possibiliting a
              reduction of mean time to repair and better organizational
              control and migration.
            `}
          />

          <Label
            value='Type'
            help
            helpValue={`
              The environment type doesn't apply any changes in your configuration,
              it's just a tag that will help in organizing
            `}
          />
          <Controller
            as={<Select />}
            name='type'
            placeholder='Select a Environment type'
            control={control}
            options={typeOptions}
            error={errors?.type}
            rules={{ required: true }}
          />

          <Label value='Name' />
          <Input
            type='text'
            variant='outlined'
            name='name'
            placeholder='Environment name'
            error={errors?.name}
            inputref={register({ required: true })}
          />

          <GridButtons>
            <BackButton>
              <Button
                buttonType='outlinedSecondary'
                onClick={(event) => onCancel(event)}
                disabled={loading}
              >
                CANCEL
              </Button>
            </BackButton>
            <ConfirmButton>
              <Button
                type='submit'
                disabled={!changedValues}
                loading={loading}
              >
                CONFIRM
              </Button>
            </ConfirmButton>
          </GridButtons>

        </form>
      </Container>
    </>
  )
}

export default EditEnvironment
