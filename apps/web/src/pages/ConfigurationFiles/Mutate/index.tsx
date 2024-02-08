import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import type { ConfigFilesPageBaseParams } from '../types'
import { GridButtons, CancelButton, ConfirmButton } from './styled'
import {
  Container,
  Text,
  TextArea,
  Label,
  Input,
  Button,
} from 'src/components/Forms'
import { resourceTypePluralToSingular } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import int from 'src/utils/int'

type ConfigFileFormMutateParams = ConfigFilesPageBaseParams & {
  configFileId?: string
}
function ConfigFileFormMutate() {
  const navigate = useNavigate()
  const { resourceType, resourceId, configFileId } =
    useParams<ConfigFileFormMutateParams>()

  const resourceTypeAPI = resourceTypePluralToSingular[resourceType]
  const hasConfigFileId = Boolean(configFileId)
  const addEditSuccessMessage = hasConfigFileId ? 'updated' : 'added'
  const successMessage = {
    applications: `Configuration file ${addEditSuccessMessage}. A new deployment is required for your changes to take effect.`,
    services: `Configuration file ${addEditSuccessMessage}. You need to restart or reload the service for your changes to take effect.`,
  } as const
  const resourceDetailsPath = path.join(
    String(location?.pathname),
    '..',
    hasConfigFileId ? '' : '..'
  )

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  const { notifySuccess, notifyError } = useNotifications()
  const { data, update, add, isSubmitting } = useConfigFile(int(configFileId))
  const { handleSubmit, register, formState, setError, getValues, setValue } =
    useForm()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(formError, setError, fieldList)

  const onSubmit = (newData: Record<string, any>) => {
    const handleAddEdit = hasConfigFileId ? update : add

    handleAddEdit(
      // 'Add' operation don't need 'id' and 'Edit' operation don't need 'resourceType/resourceId'.
      // However, Devopness API - by design - ignore unexpected Request Body fields on every
      // POST/PUT request, so this is safe.
      {
        id: Number(configFileId),
        resourceType: resourceTypeAPI,
        resourceId: int(resourceId),
        target: SdkModels.VariableTarget.ResourceConfigFile,
        type: SdkModels.VariableType.File,
        key: newData.key,
        value: newData.value,
        hidden: false,
      },
      () => {
        notifySuccess(successMessage[resourceType])
        navigate(resourceDetailsPath)
      },
      (error) => {
        notifyError(error.message)
        setFormError(error)
      }
    )
  }

  const onCancel = (): void => {
    navigate(resourceDetailsPath)
  }

  useEffect(() => {
    if (hasConfigFileId && data) {
      const { key, value } = data
      setValue('key', key)
      setValue('value', value)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    data,
  ])

  // TODO: refactor this 'return' to use Stepper because it's the pattern used in other forms (see: Applications New, Services New, etc)
  return (
    <Container>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title={`Copy and paste multiple environment variables from a configuration file`}
          subTitle={`
            Your file will be registered from the ${resourceType} root directory,
            and a new deployment is required for your changes to take effect.
            You can paste the contents of a configuration file (e.g.: ".cnf", ".env", ".toml", ".yaml")
            or any other file that you want to be deployed to ${resourceType} your  directory.
          `}
        />

        <Label
          value="File"
          help
          helpValue={`
            The file will be deployed to its relative path under the ${resourceType} root directory.
            If an existing file with the exact same path and name already exists in your
            ${resourceType} repository, its content will be replaced by the value defined here.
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
              disabled={isSubmitting}
              buttonType="outlinedSecondary"
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={isSubmitting}
              loading={isSubmitting}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default ConfigFileFormMutate
