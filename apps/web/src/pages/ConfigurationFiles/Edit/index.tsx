import React, { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import { SdkExceptions, SdkModels } from '@devopness/sdk-js'

import { GridButtons, CancelButton, ConfirmButton } from './styled'
import {
  Container,
  Text,
  Label,
  Input,
  TextArea,
  Button,
  Alert,
} from 'src/components/Forms'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import useConfigFile from 'src/services/hooks/configFile'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'

interface ConfigFileFormData {
  key: string
  value: string
  hidden: {
    label: string
    value: boolean
  }
}

interface EditConfigFileProps {
  configFileId: string
  environmentId: string
}

const EditConfigFile = ({
  configFileId,
  environmentId,
}: EditConfigFileProps) => {
  const { navigate, location } = useLocation()
  const [resource, setResource] = useState<string>('')
  const {
    data: configFile,
    isLoading: isLoadingConfigFile,
    update,
    isUpdating,
  } = useConfigFile(Number(configFileId), { revalidateOnFocus: false })
  const { formState, handleSubmit, register, setError, setValue, getValues } =
    useForm()
  const { data: environment, isLoading: isLoadingEnvironment } = useEnvironment(
    int(environmentId),
    { revalidateOnFocus: false }
  )
  const { notifySuccess } = useNotifications()

  const [alertError, setAlertError] = useState<string | null>(null)

  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | null | undefined
  >(null)

  const parsedResource = () =>
    resource.slice(0, resource.length - 1) ?? 'resource'

  const isFirstRender = useRef(true)

  const fieldList: string[] = Object.keys(getValues())
  useFormError(formError, setError, fieldList)
  const handleFormValues = (configFileData: SdkModels.Variable) => {
    setValue('key', configFileData.key)
    setValue('value', configFileData.value)
    if (configFileData.hidden) {
      setValue('hidden', { label: 'Hidden', value: true })
    } else {
      setValue('hidden', { label: 'Display', value: false })
    }
  }

  const backToConfigFileDetails = () => {
    navigate(`../${configFileId}`)
  }

  const onSubmit = (newData: ConfigFileFormData) => {
    if (configFile?.data?.id) {
      const configFileUpdateData: SdkModels.VariableUpdate = {
        id: configFile.data.id,
        target: SdkModels.VariableTarget.ResourceConfigFile,
        type: SdkModels.VariableType.File,
        hidden: false,
        key: newData.key,
        value: newData.value,
      }

      update(
        {
          variableId: configFile.data.id,
          variableUpdate: configFileUpdateData,
        },
        () => {
          notifySuccess(
            resource === 'applications'
              ? 'Configuration file updated. A new deployment is required for your changes to take effect.'
              : 'Configuration file updated. You need to restart or reload the service for your changes to take effect.'
          )
          backToConfigFileDetails()
        },
        (error) => {
          setFormError(error)
        }
      )
    }
  }

  const onCancel = (): void => {
    backToConfigFileDetails()
  }

  useEffect(() => {
    if (location.pathname.includes('applications')) {
      setResource('applications')
    }
    if (location.pathname.includes('services')) {
      setResource('services')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])

  useEffect(() => {
    configFile?.data && handleFormValues(configFile.data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configFile?.data])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (resource !== 'services' && resource !== 'applications') {
      setAlertError(`Resource does not support configuration files.`)
    } else if (!configFile?.data) {
      setAlertError('404 Not found.')
    } else {
      setAlertError(null)
    }
  }, [resource, configFile?.data, configFile])

  useEffect(() => {
    if (!isLoadingEnvironment && resource) {
      if (
        !environment?.current_user_permissions?.includes(
          `${resource.slice(0, resource.length - 1)}:update`
        )
      ) {
        backToConfigFileDetails()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [environment, isLoadingEnvironment])

  return (
    <Container>
      {alertError ? (
        <Alert type="error" alertDescription={alertError} />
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
            placeholder={`var_1: "example1"
              sub_var_2: "example2"\nvar_3: "example3"\nvar_4: "example4"`}
            error={formState.errors?.value}
            disabled={
              configFile?.data ? Boolean(configFile?.data?.hidden) : false
            }
            inputref={register({ required: true })}
          />

          <GridButtons>
            <CancelButton>
              <Button
                type="button"
                disabled={isLoadingConfigFile}
                buttonType="outlinedSecondary"
                onClick={onCancel}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button
                type="submit"
                disabled={isUpdating || configFile?.data?.hidden}
                loading={isUpdating}
              >
                CONFIRM
              </Button>
            </ConfirmButton>
          </GridButtons>
        </form>
      )}
    </Container>
  )
}

export default EditConfigFile
