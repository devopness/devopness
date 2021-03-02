import React, { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { navigate, useParams } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import useFormError from '../../../hooks/useFormError'

import { useStaticData } from '../../../app/redux/static-data'
import { useEnvironments } from '../../../redux/environments'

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

interface FormData {
  type: {
    label: string;
    value: any;
  };
  name: string;
};

interface TypeOptions extends SdkModels.EnvironmentOptionType {
  label?: string;
}

const EditEnvironment = () => {
  const [typeOptions, setTypeOptions] = useState<TypeOptions[]>([])
  const [changedValues, setChangedValues] = useState(false)

  const { environmentId } = useParams()

  const {
    setValue,
    setError,
    register,
    handleSubmit,
    watch,
    control,
    errors,
    getValues
  } = useForm<FormData>()

  const {
    openedEnvironment,
    updateEnvironment,
    resetEnvironmentError,
    fetchEnvironmentsByProjectId,
    resetEnvironmentData,
  } = useEnvironments()

  const {
    fetchEnvironmentOptions,
    staticData,
    resetOptions
  } = useStaticData()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(openedEnvironment.error, setError, fieldList, resetEnvironmentError)

  const watchAllFields = watch()

  const onSubmit = (data: FormData) => {
    updateEnvironment({
      id: environmentId,
      type: data.type.value,
      name: data.name
    })
  }

  const onCancel = (event: any) => {
    event.preventDefault()
    navigate(-1)
  }

  const handleSetFormData = (typeOptionsData: TypeOptions[], environment: SdkModels.Environment) => {
    const typeOption: any = typeOptionsData.find(typeOption => {
      return typeOption.value === environment.type
    })

    typeOption && setValue('type', typeOption)
    setValue('name', environment.name)
  }

  const handleTypeOptions = () => {
    const { environments } = staticData

    if (environments.types) {
      const typeOptionsData = environments.types.map((type: SdkModels.EnvironmentOptionType) => {
        return {
          label: type.human_readable,
          ...type
        }
      })

      setTypeOptions(typeOptionsData)

      if (openedEnvironment.data !== null) {
        handleSetFormData(typeOptionsData, openedEnvironment.data)
      }
    }
  }

  const handleFormChanges = () => {
    const changedType = (watchAllFields.type?.value !== openedEnvironment.data?.type)
    const changedName = (watchAllFields.name !== openedEnvironment.data?.name)

    if (changedType || changedName) {
      setChangedValues(true)
    }
  }

  useEffect(() => {
    if (watchAllFields.name || watchAllFields.type) {
      handleFormChanges()
    }
  }, [watchAllFields.name, watchAllFields.type])

  useEffect(() => {
    if (openedEnvironment.success) {
      fetchEnvironmentsByProjectId()
      navigate(-1)
    }
  }, [
    openedEnvironment.error,
    openedEnvironment.success
  ])

  useEffect(() => {
    if (staticData.environments.types) {
      handleTypeOptions()
    }
  }, [
    openedEnvironment.data,
    staticData.environments.types,
  ])

  useEffect(() => {
    fetchEnvironmentOptions()
    return () => {
      resetEnvironmentData()
      resetOptions()
    }
  }, [])

  return (
    <Container>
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
          defaultValue={null}
          error={errors?.type}
          rules={{ required: true }}
        />

        <Label value='Name' />
        <Input
          type='text'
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
              onClick={onCancel}
              disabled={openedEnvironment.loading}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button type='submit' disabled={!changedValues} loading={openedEnvironment.loading}>
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default EditEnvironment
