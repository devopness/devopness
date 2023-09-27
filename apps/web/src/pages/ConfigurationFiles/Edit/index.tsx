import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import { Redirect } from '@reach/router'
import type { NavigateFn } from '@reach/router'

import { GridButtons, CancelButton, ConfirmButton } from './styled'
import {
  Container,
  Text,
  Label,
  Input,
  TextArea,
  Button,
  Alert,
  Loading,
} from 'src/components/Forms'
import { resourceTypeHumanReadable } from 'src/constants/resourceTypes'
import type { ResourceTypesInApp } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import useVariable from 'src/services/hooks/variable'
import { isValidResourceType } from 'src/utils/resourceType'
import { isDefined } from 'src/utils/type-guards'

interface ConfigFileFormData {
  key: string
  value: string
}

interface EditConfigFileProps {
  configFileId: string
  navigate: NavigateFn
}

const VALID_RESOURCE_TYPES_TO_ROUTE = [
  'applications',
  'services',
] as ResourceTypesInApp[]

const SUCCESS_MESSAGES = {
  applications:
    'Configuration file updated. A new deployment is required for your changes to take effect',
  services:
    'Configuration file updated. You need to restart or reload the service for your changes to take effect',
} as Record<ResourceTypesInApp, string>

export default function EditConfigFile({
  configFileId,
  navigate,
}: EditConfigFileProps) {
  const configFileDetailsPath = '..'
  const isValidRoute = VALID_RESOURCE_TYPES_TO_ROUTE.map((resourceType) =>
    location.pathname.includes(resourceType)
  ).some(Boolean)

  const { notifySuccess, notifyError } = useNotifications()
  const { isUserAllowedTo, isLoading: isLoadingPermissions } =
    useUserPermissions()

  const {
    data: configFile,
    isLoading: isLoadingConfigFile,
    isError: isErrorConfigFile,
    update,
    isUpdating,
  } = useVariable(Number(configFileId), { revalidateOnFocus: false })
  const resourceType = configFile?.resource_type
  const isLoading = isLoadingConfigFile || isLoadingPermissions
  const resourceHumanReadable =
    isDefined(configFile) &&
    isValidResourceType(VALID_RESOURCE_TYPES_TO_ROUTE)(configFile.resource_type)
      ? resourceTypeHumanReadable[configFile.resource_type]
      : 'resource'

  const { formState, handleSubmit, register, setValue, watch } =
    useForm<ConfigFileFormData>()

  useEffect(() => {
    if (!isDefined(configFile)) return

    setValue('key', configFile.key)
    setValue('value', configFile.value)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    configFile,
  ])

  useEffect(() => {
    register('key')
    register('value')
  }, [
    register,
  ])

  if (!isValidRoute) {
    return (
      <Alert
        type="error"
        alertDescription={'Resource does not support configuration files'}
      />
    )
  }

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  if (isDefined(resourceType) && !isUserAllowedTo(`${resourceType}:update`)) {
    return (
      <Redirect
        noThrow
        replace
        to={configFileDetailsPath}
      />
    )
  }

  if (isErrorConfigFile || (!isLoadingConfigFile && !configFile)) {
    return (
      <Alert
        type="error"
        alertDescription={'404 Not found'}
      />
    )
  }

  const onSubmit: SubmitHandler<ConfigFileFormData> = (newData) => {
    if (!configFile?.id) return
    const configFileUpdateData: SdkModels.VariableUpdate = {
      id: configFile.id,
      target: SdkModels.VariableTarget.ResourceConfigFile,
      type: SdkModels.VariableType.File,
      hidden: false,
      key: newData.key,
      value: newData.value,
    }

    update(
      {
        variableId: configFile.id,
        variableUpdate: configFileUpdateData,
      },
      () => {
        const successMessage =
          isDefined(resourceType) &&
          isValidResourceType(VALID_RESOURCE_TYPES_TO_ROUTE)(resourceType)
            ? SUCCESS_MESSAGES[resourceType]
            : SUCCESS_MESSAGES['services']
        notifySuccess(successMessage)
        navigate(configFileDetailsPath)
      },
      (error) => {
        notifyError(error.message)
      }
    )
  }

  const onCancel = () => {
    navigate(configFileDetailsPath)
  }

  return (
    <Container>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title={`Copy and paste multiple environment variables from a configuration file`}
          subTitle={`
            Your file will be registered from the ${resourceHumanReadable} root directory,
            and a new deployment is required for your changes to take effect.
            You can paste the contents of a configuration file (e.g.: ".cnf", ".env", ".toml", ".yaml")
            or any other file that you want to be deployed to your ${resourceHumanReadable} directory.
          `}
        />

        <Label
          value="File"
          help
          helpValue={`
            The file will be deployed to its relative path under the ${resourceHumanReadable} root directory.
            If an existing file with the exact same path and name already exists in your
            ${resourceHumanReadable} repository, its content will be replaced by the value defined here.
          `}
        />
        <Input
          type="text"
          key="key"
          name="key"
          error={formState.errors?.key}
          inputref={register({ required: true })}
          defaultValue={watch('key')}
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
          placeholder={`var_1: "example1"\nsub_var_2: "example2"\nvar_3: "example3"\nvar_4: "example4"`}
          error={formState.errors?.value}
          disabled={configFile?.hidden ?? false}
          inputref={register({ required: true })}
          defaultValue={watch('value')}
        />

        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              buttonType="outlinedSecondary"
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={isUpdating || configFile?.hidden}
              loading={isUpdating}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}
