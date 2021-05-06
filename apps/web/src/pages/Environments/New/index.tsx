import React, { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import useFormError from '../../../hooks/useFormError'

import { useStaticData } from '../../../app/redux/static-data'
import { useEnvironments } from '../../../redux/environments'
import { useProjects } from '../../../app/redux/projects'
import useLocation from 'src/hooks/useLocation'

import {
  Label,
  Input,
  Text,
  Container,
  Button,
} from '../../../components/Forms'
import Select, { OptionProps } from 'src/components/Forms/Select'

import { GridButtons, CancelButton, ConfirmButton } from './styled'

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

  const { fetchEnvironmentOptions, staticData, resetOptions } = useStaticData()

  const {
    register,
    handleSubmit,
    formState,
    setError,
    control,
    getValues,
  } = useForm<FormData>()

  const {
    addEnvironment,
    openedEnvironment,
    resetEnvironmentError,
  } = useEnvironments()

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
    navigate(`/projects/${openedProject.data?.id}/environments/`)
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
    if (openedEnvironment.success && openedEnvironment.data) {
      navigate(`/projects/${openedProject.data?.id}/environments/`)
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

  return (
    <Container>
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
          render={(controllerProps) => (
            <Select
              inputref={controllerProps.ref}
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

        <Label value="Name" />
        <Input
          type="text"
          name="name"
          placeholder="Environment name"
          error={formState.errors?.name}
          inputref={register({ required: true })}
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
