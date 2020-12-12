import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { useForm, Controller } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { useFormError } from '../../../app/hooks/useFormError'

import { useStaticData } from '../../../app/redux/static-data'
import { useEnvironments } from '../../../redux/environments'
import { useProjects } from '../../../app/redux/projects'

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

type FormData = {
  type: {
    label: string;
    value: any;
  };
  name: string;
};

interface TypeOptions extends SdkModels.EnvironmentOptionType {
  label?: string;
}

const NewEnvironment = () => {
  const [loading, setLoading] = useState(false)
  const [typeOptions, setTypeOptions] = useState<TypeOptions[]>([])

  const { openedProject } = useProjects()

  const {
    fetchEnvironmentOptions,
    staticData,
    resetOptions
  } = useStaticData()

  const {
    register,
    handleSubmit,
    errors,
    setError,
    control
  } = useForm<FormData>()

  const {
    addEnvironment,
    openedEnvironment,
    resetEnvironmentError,
  } = useEnvironments()

  useFormError(openedEnvironment.error, setError, resetEnvironmentError)

  const onSubmit = (data: FormData): void => {
    addEnvironment({
      type: data.type.value,
      name: data.name,
    })
    setLoading(true)
  }

  const onCancel = (event: any): void => {
    event.preventDefault()
    navigate(`/projects/${openedProject.data?.id}/environments/`)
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
    }
  }

  useEffect(() => {
    if (openedEnvironment.success && (openedEnvironment.data !== null)) {
      navigate(`/projects/${openedProject.data?.id}/environments/${openedEnvironment.data?.id}/link-servers/`)
    }
    setLoading(false)
  }, [
    openedEnvironment.error,
    openedEnvironment.success
  ])

  useEffect(() => {
    if (staticData.environments.types) {
      handleTypeOptions()
    }
  }, [staticData.environments.types])

  useEffect(() => {
    fetchEnvironmentOptions()

    return () => {
      resetOptions()
    }
  }, [])

  return (
    <Container>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title='Ease your project management by gathering its resources by environments'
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
          control={control}
          options={typeOptions}
          defaultValue={null}
          placeholder='Select a Environment type'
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
              onClick={(event) => onCancel(event)}
              disabled={loading}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button type='submit' disabled={loading} loading={loading}>
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default NewEnvironment
