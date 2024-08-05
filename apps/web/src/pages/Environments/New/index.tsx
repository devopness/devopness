import React, { useEffect, useState } from 'react'
import { useForm, Controller, FormProvider } from 'react-hook-form'

import { useParams } from '@reach/router'

import { GridButtons, CancelButton, ConfirmButton, Img } from './styled'
import { useStaticData } from 'src/app/redux/static-data'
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
import type { RouteParams } from 'src/constants/routes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import { useEnvironment } from 'src/services/hooks/environment'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

const environmentImage = getImageAssetURLFor('add-environment-image.png')

type EnvironmentType = Parameters<
  ReturnType<typeof useEnvironment>['create']
>[0]['type']

interface FormData {
  type: OptionProps<EnvironmentType>
  name: string
}

type NewEnvironmentParams = Pick<RouteParams, 'projectId'>

function NewEnvironment() {
  const { projectId } = useParams<NewEnvironmentParams>()
  const [
    typeOptions,
    setTypeOptions,
  ] = useState<FormData['type'][]>([])
  const { navigate } = useLocation()
  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)
  const { fetchEnvironmentOptions, staticData, resetOptions } = useStaticData()
  const { triggerNotification } = useNotifications()

  const useFormMethods = useForm<FormData>()
  const { register, handleSubmit, formState, setError, control } =
    useFormMethods

  const { create, isMutating: isCreating } = useEnvironment()

  const onSubmit = (data: FormData): void => {
    create(
      {
        projectId: int(projectId),
        type: data.type.value,
        name: data.name,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'environment',
          operation: 'add',
        })
        navigate(
          joinPaths([
            location.pathname as '/projects/:id/environments/add',
            '../',
            String(data.id) as ':resourceId',
          ])
        )
      },
      (error) => {
        const parsedError = parseApiError(error)
        setFormError(parsedError.formError.apiMessage)
        setError(...parsedError.fieldError)
      }
    )
  }

  const onCancel = (): void => {
    navigate(
      joinPaths([
        location.pathname as '/projects/:id/environments/add',
        '../',
      ])
    )
  }

  const handleTypeOptions = () => {
    const { environments } = staticData

    if (environments.types) {
      const typeOptionsData = environments.types.map(({ value, ...type }) => ({
        label: type.human_readable,
        value: value as EnvironmentType,
        ...type,
      }))

      setTypeOptions(typeOptionsData)
    }
  }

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

  const handleDisplayAlertError = (message?: string) => {
    if (message) {
      return (
        <Alert
          type="error"
          alertDescription={message}
        />
      )
    }
  }

  return (
    <FormProvider {...useFormMethods}>
      <Container>
        {formError !== null && handleDisplayAlertError(formError)}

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
                disabled={isCreating}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button
                type="submit"
                disabled={isCreating}
                loading={isCreating}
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
