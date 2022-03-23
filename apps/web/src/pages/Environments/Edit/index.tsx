import React, { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { getImageAssetURLFor } from 'src/helpers/assets'

import { useStaticData } from 'src/app/redux/static-data'
import { useEnvironments } from 'src/redux/environments'

import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'

import {
  Text,
  Illustration,
  Label,
  Input,
  Container,
  Button,
} from 'src/components/Forms'
import Select, { OptionProps } from 'src/components/Forms/Select'

import { GridButtons, CancelButton, ConfirmButton, Img } from './styled'
interface FormData {
  type: {
    label: string
    value: any
  }
  name: string
}

interface EditEnvironmentProps {
  environmentId: string
}

const environmentImage = getImageAssetURLFor('add-environment-image.png')

const EditEnvironment = ({ environmentId }: EditEnvironmentProps) => {
  const [typeOptions, setTypeOptions] = useState<OptionProps[]>([])
  const { navigate } = useLocation()
  const [
    persistedProjectOnboarding,
    setPersistedProjectOnboarding,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')
  const {
    setValue,
    setError,
    register,
    handleSubmit,
    control,
    formState,
    getValues,
  } = useForm<FormData>()

  const {
    openedEnvironment,
    updateEnvironment,
    resetEnvironmentError,
  } = useEnvironments()

  const { fetchEnvironmentOptions, staticData, resetOptions } = useStaticData()

  const projectOnBoarding = persistedProjectOnboarding.includes('true')

  const fieldList: string[] = Object.keys(getValues())
  useFormError(
    openedEnvironment.error,
    setError,
    fieldList,
    resetEnvironmentError
  )

  const onSubmit = (data: FormData) => {
    updateEnvironment({
      id: environmentId,
      type: data.type.value,
      name: data.name,
    })
    backToListOfEnvironments()
  }

  const backToListOfEnvironments = () => {
    navigate('../../')
  }

  const handleSetFormData = (
    typeOptionsData: OptionProps[],
    environment: SdkModels.Environment
  ) => {
    const typeOption: any = typeOptionsData.find((typeOption) => {
      return typeOption.value === environment.type
    })

    typeOption && setValue('type', typeOption)
    setValue('name', environment.name)
  }

  const handleTypeOptions = (environmentData: SdkModels.Environment) => {
    const { environments } = staticData

    if (environments.types) {
      const typeOptionsData = environments.types.map(
        (type: SdkModels.EnvironmentOptionType) => ({
          label: type.human_readable,
          ...type,
        })
      )

      setTypeOptions(typeOptionsData)
      handleSetFormData(typeOptionsData, environmentData)
    }
  }

  const stopOnboarding = () => {
    if (projectOnBoarding) {
      setPersistedProjectOnboarding('false')
    }
  }

  useEffect(() => {
    if (openedEnvironment.success) {
      stopOnboarding()
      backToListOfEnvironments()
    }
  }, [openedEnvironment.success])

  useEffect(() => {
    if (openedEnvironment.data !== null && staticData.environments.types) {
      handleTypeOptions(openedEnvironment.data)
    }
  }, [openedEnvironment.data, staticData.environments.types])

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
          rules={{ required: true }}
          defaultValue={null}
        />
        <GridButtons>
          <CancelButton>
            {!projectOnBoarding && (
              <Button
                type="button"
                buttonType="outlinedSecondary"
                onClick={backToListOfEnvironments}
                disabled={openedEnvironment.loading}
              >
                CANCEL
              </Button>
            )}
          </CancelButton>
          <ConfirmButton>
            <Button type="submit" loading={openedEnvironment.loading}>
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default EditEnvironment
