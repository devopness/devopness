import React, { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { SdkModels, SdkExceptions } from '@devopness/sdk-js'

import useFormError from '../../../hooks/useFormError'

import { useStaticData } from '../../../app/redux/static-data'
import { useEnvironments } from '../../../redux/environments'
import { useProjects } from '../../../app/redux/projects'
import useLocation from 'src/hooks/useLocation'

import { getImageAssetURLFor } from 'src/helpers/assets'

import {
  Text,
  Illustration,
  Label,
  Input,
  Container,
  Button,
  Alert,
} from 'src/components/Forms'

import Select, { OptionProps } from 'src/components/Forms/Select'

import { GridButtons, CancelButton, ConfirmButton, Img } from './styled'

const environmentImage = getImageAssetURLFor('add-environment-image.png')

interface FormData {
  type: {
    label: string
    value: any
  }
  name: string
}

const NewEnvironment = () => {
  const [typeOptions, setTypeOptions] = useState<OptionProps[]>([])
  const { navigate } = useLocation()
  const { openedProject } = useProjects()
  const [formErrors, setFormErrors] =
    useState<SdkExceptions.ErrorResponseData | null>(null)
  const { fetchEnvironmentOptions, staticData, resetOptions } = useStaticData()

  const { register, handleSubmit, formState, setError, control, getValues } =
    useForm<FormData>()

  const { addEnvironment, openedEnvironment, resetEnvironmentError } =
    useEnvironments()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(
    openedEnvironment.error,
    setError,
    fieldList,
    resetEnvironmentError
  )

  const onSubmit = (data: FormData): void => {
    addEnvironment({
      type: data.type.value,
      name: data.name,
    })
  }

  const onCancel = (): void => {
    navigate(-1)
  }

  const handleTypeOptions = () => {
    const { environments } = staticData

    if (environments.types) {
      const typeOptionsData = environments.types.map(
        (type: SdkModels.EnvironmentOptionType) => {
          return {
            label: type.human_readable,
            ...type,
          }
        }
      )

      setTypeOptions(typeOptionsData)
    }
  }

  useEffect(() => {
    if (openedEnvironment.error !== null) {
      setFormErrors(openedEnvironment.error)
    } else if (openedEnvironment.error !== null) {
      setFormErrors(null)
    }
  }, [openedEnvironment.error, openedEnvironment.success])

  useEffect(() => {
    if (openedEnvironment.success && openedEnvironment.data) {
      navigate(-1)
    }
  }, [openedProject.data, openedEnvironment.success])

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
  const handleDisplayAlertError = (errors: SdkExceptions.ErrorResponseData) => {
    if (errors.message) {
      return <Alert type="error" alertDescription={errors.message} />
    }
  }

  return (
    <Container>
      {formErrors !== null && handleDisplayAlertError(formErrors)}

      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title="Ease your project management by gathering its resources by environments"
          subTitle={`
            With Devopness, you can organize project resources
            by as many environments as you wish, possibiliting a
            reduction of mean time to repair and better organizational
            control and migration.
          `}
        />
        <Illustration>
          <Img src={environmentImage} />
        </Illustration>
        <Label value="Name" />
        <Input
          type="text"
          name="name"
          placeholder="Environment name"
          error={formState.errors?.name}
          inputref={register({ required: true })}
        />
        <Label
          value="Type"
          help
          helpValue={`
            The environment type doesn't apply any changes in your configuration,
            it's just a tag that will help in organizing
          `}
        />
        <Controller
          control={control}
          render={({ ref, ...controllerProps }) => (
            <Select
              inputref={ref}
              options={typeOptions}
              error={formState.errors?.type}
              {...controllerProps}
            />
          )}
          key="type"
          name="type"
          placeholder="Select a Environment type"
          rules={{ required: true }}
          defaultValue={null}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              buttonType="outlinedSecondary"
              onClick={onCancel}
              disabled={openedEnvironment.loading}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={openedEnvironment.loading}
              loading={openedEnvironment.loading}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default NewEnvironment
