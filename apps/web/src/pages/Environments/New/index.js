import React, { useEffect, useState } from 'react'

import { useForm, Controller } from 'react-hook-form'
import { navigate } from '@reach/router'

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

const NewEnvironment = (props) => {
  const [loading, setLoading] = useState(false)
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
    const { type, name } = data

    addEnvironment({
      'type': type.value,
      'name': name,
    })
    setLoading(true)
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
    setLoading(false)
  }, [error, success])

  return (
    <>
      <Container noLine>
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
                disabled={loading}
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

export default NewEnvironment
