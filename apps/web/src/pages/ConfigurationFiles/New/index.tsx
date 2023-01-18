import React, { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import { SdkExceptions, SdkModels } from '@devopness/sdk-js'

import { GridButtons, CancelButton, ConfirmButton } from './styled'
import {
  Container,
  Text,
  TextArea,
  Label,
  Input,
  Button,
  Alert,
} from 'src/components/Forms'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import useConfigFile from 'src/services/hooks/configFile'

interface ConfigFileFormProps {
  projectId: string
  environmentId: string
  applicationId: string
  serviceId: string
}

const ConfigFileForm = ({
  projectId,
  environmentId,
  applicationId,
  serviceId,
}: ConfigFileFormProps) => {
  const { navigate, location } = useLocation()
  const { addConfigFileToApplication, addConfigFileToService, isCreating } =
    useConfigFile(undefined)
  const [alertError, setAlertError] = useState<string | null>(null)
  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | null | undefined
  >(null)
  const [resourceId, setResourceId] = useState<string>('')
  const [resource, setResource] = useState<string>('')
  const isFirstRender = useRef(true)
  const { notifySuccess } = useNotifications()

  const parsedResource = () =>
    resource.slice(0, resource.length - 1) ?? 'resource'

  const { handleSubmit, register, formState, setError, getValues } = useForm()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(formError, setError, fieldList)

  const backToConfigFilesList = `/projects/${projectId}/environments/${environmentId}/${resource}/${resourceId}/files/`

  const onSubmit = (newData: Record<string, any>) => {
    if (resource === 'applications') {
      addConfigFileToApplication(
        Number(resourceId),
        {
          target: SdkModels.VariableTarget.ResourceConfigFile,
          type: SdkModels.VariableType.File,
          key: newData.key,
          value: newData.value,
          hidden: false,
        },
        () => {
          notifySuccess(
            'Configuration file added. A new deployment is required for your changes to take effect.'
          )
          navigate(backToConfigFilesList)
        },
        (error) => {
          setFormError(error)
        }
      )
    } else if (resource === 'services') {
      addConfigFileToService(
        Number(resourceId),
        {
          target: SdkModels.VariableTarget.ResourceConfigFile,
          type: SdkModels.VariableType.File,
          key: newData.key,
          value: newData.value,
          hidden: false,
        },
        () => {
          notifySuccess(
            'Configuration file added. You need to restart or reload the service for your changes to take effect.'
          )
          navigate(backToConfigFilesList)
        },
        (error) => {
          setFormError(error)
        }
      )
    }
  }

  const onCancel = (): void => {
    navigate(backToConfigFilesList)
  }

  useEffect(() => {
    if (location.pathname.includes('applications')) {
      setResource('applications')
      setResourceId(applicationId)
    }
    if (location.pathname.includes('services')) {
      setResource('services')
      setResourceId(serviceId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (resource !== 'services' && resource !== 'applications') {
      setAlertError(`Resource does not support configuration files.`)
    } else {
      setAlertError(null)
    }
  }, [resource])

  return (
    <Container>
      {alertError ? (
        <Alert alertDescription={alertError} type="error" />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Text
            title={`Copy and paste multiple environment variables from a configuration file`}
            subTitle={`
            Your file will be registered from the ${parsedResource()} root directory,
            and a new deployment is required for your changes to take effect.
            You can paste the contents of a configuration file (e.g.: ".cnf", ".env", ".toml", ".yaml")
            or any other file that you want to be deployed to your ${parsedResource()} directory.
          `}
          />

          <Label
            value="File"
            help
            helpValue={`
            The file will be deployed to its relative path under the ${parsedResource()} root directory.
            If an existing file with the exact same path and name already exists in your
            ${parsedResource()} repository, its content will be replaced by the value defined here.
          `}
          />
          <Input
            type="text"
            key="key"
            name="key"
            placeholder="name.file"
            error={formState.errors?.key}
            inputref={register({ required: true })}
          />

          <Label
            value="Content"
            help
            helpValue={`
            Before submitting, make sure the data you enter follows
            the exact formatting of your file. If you need to edit them,
            we recommend that you do so in your source file, and then paste
            the updated content back into the field.
          `}
          />
          <TextArea
            type="text"
            key="value"
            name="value"
            error={formState.errors?.value}
            inputref={register({ required: true })}
            placeholder={`var_1: "example1"
              sub_var_2: "example2"\nvar_3: "example3"\nvar_4: "example4"`}
          />

          <GridButtons>
            <CancelButton>
              <Button
                type="button"
                disabled={isCreating}
                buttonType="outlinedSecondary"
                onClick={onCancel}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button type="submit" disabled={isCreating} loading={isCreating}>
                CONFIRM
              </Button>
            </ConfirmButton>
          </GridButtons>
        </form>
      )}
    </Container>
  )
}

export default ConfigFileForm
