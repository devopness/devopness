import React, { useEffect, useState } from 'react'

import { useForm, Controller } from 'react-hook-form'
import { navigate, useParams } from '@reach/router'

import { useStaticData } from 'app/redux/static-data'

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
  CancelButton,
  ConfirmButton,
} from './styled'

const EditEnvironment = () => {
  const [loading, setLoading] = useState(false)
  const [typeOptions, setTypeOptions] = useState([])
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

  const {
    fetchEnvironmentOptions,
    staticData,
    resetOptions
  } = useStaticData()

  const { success, error } = environments

  useFormError(error, setError, resetEnvironmentError)

  const onSubmit = ({ type, name }) => {
    updateEnvironment({ id: environmentId, type: type.value, name })
    setLoading(true)
  }

  const onCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/environments/`)
  }

  const handleTypeOptions = () => {
    const { environments } = staticData

    const typeOptionsOptionsData = environments.types
      .map((type) => ({ ...type, label: type.displayable }))

    setTypeOptions(typeOptionsOptionsData)

    if (openedEnvironment.data !== null) {
      handleEnvironmentData(typeOptionsOptionsData)
    }
  }

  const handleEnvironmentData = (typeOptionsOptionsData) => {
    const [typeOption] = typeOptionsOptionsData
      .filter(typeOption => (typeOption.value === openedEnvironment.data.type))

    setValue('type', typeOption)
    setValue('name', openedEnvironment.data.name)
  }

  const handleFormChanges = () => {
    const elementValue = {
      select: watchAllFields.type?.value !== openedEnvironment.data.type,
      input: watchAllFields.name !== openedEnvironment.data.name,
    }

    setChangedValues(elementValue.select || elementValue.input)
  }

  const watchAllFields = watch()

  useEffect(() => {
    if (watchAllFields.name || watchAllFields.type) {
      handleFormChanges()
    }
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
    if (staticData.environments.types) {
      handleTypeOptions()
    }
  }, [
    openedEnvironment.data,
    staticData.environments.types,
  ])

  useEffect(() => {
    fetchEnvironmentsById(environmentId)
    fetchEnvironmentOptions()

    return () => resetOptions()
  }, [])

  return (<Container noLine>
    <form onSubmit={handleSubmit(onSubmit)}>
      <Text
        title={`Edit Environment: ${openedEnvironment.data?.name || '-'}`}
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
        <CancelButton>
          <Button
            type='button'
            buttonType='outlinedSecondary'
            onClick={(event) => onCancel(event)}
            disabled={loading}
          >
            CANCEL
          </Button>
        </CancelButton>
        <ConfirmButton>
          <Button type='submit' disabled={!changedValues} loading={loading}>
            CONFIRM
          </Button>
        </ConfirmButton>
      </GridButtons>

    </form>
  </Container>
  )
}

export default EditEnvironment
