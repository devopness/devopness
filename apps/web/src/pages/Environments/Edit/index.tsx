import React, { useEffect, useState } from 'react'
import { useForm, Controller, FormProvider } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { GridButtons, CancelButton, ConfirmButton, Img } from './styled'
import { useStaticData } from 'src/app/redux/static-data'
import {
  Text,
  Illustration,
  Label,
  Input,
  Container,
  Button,
} from 'src/components/Forms'
import Alert from 'src/components/Forms/Alert'
import type { OptionProps } from 'src/components/Forms/Select'
import Select from 'src/components/Forms/Select'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useNotifications } from 'src/hooks/notification'
import useFormError, { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'

interface FormData {
  type: {
    label: string
    value: any
  }
  name: string
}

interface EditEnvironmentProps {
  environmentId: string
  projectId: string
}

const environmentImage = getImageAssetURLFor('add-environment-image.png')

function EditEnvironment({ environmentId, projectId }: EditEnvironmentProps) {
  const [
    typeOptions,
    setTypeOptions,
  ] = useState<OptionProps[]>([])
  const { navigate } = useLocation()
  const { triggerNotification } = useNotifications()
  const [
    formError,
    setFormError,
  ] = useState<null | {
    field: string
    apiMessage: string
  }>(null)

  const {
    mutate,
    data: openedEnvironment,
    error,
    isLoading,
    update,
    isUpdating,
    isValidating,
  } = useEnvironment(int(environmentId), {
    revalidateOnFocus: false,
  })
  const [
    persistedProjectOnboarding,
    setPersistedProjectOnboarding,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')
  const useFormMethods = useForm<FormData>()
  const {
    setValue,
    setError,
    register,
    handleSubmit,
    control,
    formState,
    getValues,
  } = useFormMethods

  const { fetchEnvironmentOptions, staticData, resetOptions } = useStaticData()

  const projectOnBoarding = persistedProjectOnboarding.includes('true')

  const fieldList: string[] = Object.keys(getValues())
  useFormError(error, setError, fieldList)

  const onSubmit = async (data: FormData) => {
    Analytics.trackActionEvent('Form Submitted', { page_title: document.title })
    setFormError(null)
    await update(
      {
        id: int(environmentId) as number,
        type: data.type.value,
        name: data.name,
      },
      () => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: 'update',
          name: 'environment',
          provider_name: 'Devopness',
          id: environmentId,
        })
        triggerNotification({
          resourceType: 'environment',
          operation: 'edit',
        })
        mutate()
        backToEnvironment()
        stopOnboarding()
      },
      (error) => {
        const parsedError = parseApiError(error as Error)
        Analytics.trackActionEvent('Form Error', {
          page_title: document.title,
          step_name: 'Environment Edit',
          error_message: parsedError.formError.apiMessage,
        })
        setFormError(parsedError.formError)
        setError(...parsedError.fieldError)
      }
    )
  }

  const backToEnvironmentsList = () => {
    Analytics.trackActionEvent('Form Event', {
      event_name: 'Cancel Form',
      step_name: 'Environment Edit',
    })
    navigate(`/projects/${projectId}/environments`)
  }

  const backToEnvironment = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}`)
  }

  const handleSetFormData = (
    typeOptionsData: OptionProps[],
    environment: SdkModels.Environment
  ) => {
    const typeOption: any = typeOptionsData.find(
      (typeOption) => typeOption.value === environment.type
    )

    typeOption && setValue('type', typeOption)
    setValue('name', environment.name)
  }

  const handleTypeOptions = (environmentData: SdkModels.Environment) => {
    const { environments } = staticData

    if (environments.types) {
      const typeOptionsData = environments.types.map((type) => ({
        label: type.human_readable,
        ...type,
      }))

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
    if (openedEnvironment && staticData.environments.types) {
      handleTypeOptions(openedEnvironment)
    }
  }, [
    openedEnvironment,
    staticData.environments.types,
  ])

  useEffect(() => {
    fetchEnvironmentOptions()
    return () => {
      resetOptions()
    }
  }, [])

  return (
    <FormProvider {...useFormMethods}>
      <Container>
        {formError && (
          <Alert
            type="error"
            alertDescription={formError.apiMessage}
          />
        )}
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
                  onClick={backToEnvironmentsList}
                  disabled={isLoading}
                >
                  CANCEL
                </Button>
              )}
            </CancelButton>
            <ConfirmButton>
              <Button
                type="submit"
                disabled={isUpdating || isValidating}
                loading={isUpdating}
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

export default EditEnvironment
