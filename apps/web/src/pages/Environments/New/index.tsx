import React, { useEffect, useState } from 'react'
import { useForm, Controller, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'

import { useStaticData } from '../../../app/redux/static-data'
import useFormError from '../../../hooks/useFormError'
import { useEnvironments } from '../../../redux/environments'
import { GridButtons, CancelButton, ConfirmButton, Img } from './styled'
import {
  Text,
  Illustration,
  Label,
  Input,
  Container,
  Button,
  Alert,
} from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/Select'
import Select from 'src/components/Forms/Select'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'

const environmentImage = getImageAssetURLFor('add-environment-image.png')

interface FormData {
  type: {
    label: string
    value: any
  }
  name: string
}

interface NewEnvironmentProps {
  projectId: string
}

function NewEnvironment({ projectId }: NewEnvironmentProps) {
  const [
    typeOptions,
    setTypeOptions,
  ] = useState<OptionProps[]>([])
  const { navigate } = useLocation()
  const [
    formErrors,
    setFormErrors,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { fetchEnvironmentOptions, staticData, resetOptions } = useStaticData()
  const { notifySuccess } = useNotifications()

  const useFormMethods = useForm<FormData>()
  const { register, handleSubmit, formState, setError, control, getValues } =
    useFormMethods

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
    notifySuccess('Environment added')
    navigate(`/projects/${projectId}/environments`)
  }

  const onCancel = (): void => {
    navigate(`/projects/${projectId}/environments`)
  }

  const handleTypeOptions = () => {
    const { environments } = staticData

    if (environments.types) {
      const typeOptionsData = environments.types.map((type) => ({
        label: type.human_readable,
        ...type,
      }))

      setTypeOptions(typeOptionsData)
    }
  }

  useEffect(() => {
    if (openedEnvironment.error !== null) {
      setFormErrors(openedEnvironment.error)
    } else if (openedEnvironment.error !== null) {
      setFormErrors(null)
    }
  }, [
    openedEnvironment.error,
    openedEnvironment.success,
  ])

  useEffect(() => {
    if (staticData.environments.types) {
      handleTypeOptions()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    staticData.environments.types,
  ])

  useEffect(() => {
    fetchEnvironmentOptions()

    return () => {
      resetOptions()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const handleDisplayAlertError = (errors: SdkExceptions.ErrorResponseData) => {
    if (errors.message) {
      return (
        <Alert
          type="error"
          alertDescription={errors.message}
        />
      )
    }
  }

  return (
    <FormProvider {...useFormMethods}>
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
    </FormProvider>
  )
}

export default NewEnvironment
