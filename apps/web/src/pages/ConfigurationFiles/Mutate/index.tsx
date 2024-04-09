import React, { useState } from 'react'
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
import { useNotifications } from 'src/hooks/notification'
import useFormError from 'src/hooks/useFormError'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import int from 'src/utils/int'
import { isObjectKeyValidator } from 'src/utils/type-guards'

type ConfigFileFormMutateParams = ConfigFilesPageBaseParams & {
  configFileId?: string
}
function ConfigFileFormMutate() {
  const navigate = useNavigate()
  const { resourceType, resourceId, configFileId } =
    useParams<ConfigFileFormMutateParams>()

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
  const {
    data: file,
    update,
    add,
    isSubmitting,
  } = useConfigFile({
    resourceType,
    resourceId: int(resourceId),
    variableId: int(configFileId),
  })
  const { handleSubmit, register, formState, setError, getValues } = useForm()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(formError, setError, fieldList)

  const onSubmit = (newData: Record<string, any>) => {
    const handleAddEdit = hasConfigFileId ? update : add

    handleAddEdit(
      // 'Add' operation does not need 'id' and
      // 'Edit' operation does not need 'resourceType|resourceId'.
      // However, Devopness API - by design - ignores unexpected
      // Request Body fields on every POST/PUT request, so this
      // is safe.
      {
        id: Number(configFileId),
        target: SdkModels.VariableTarget.ResourceConfigFile,
        type: SdkModels.VariableType.File,
        key: newData.key,
        value: newData.value,
        hidden: false,
      },
      () => {
        const message = isObjectKeyValidator(successMessage)(resourceType)
          ? successMessage[resourceType]
          : `Configuration file ${addEditSuccessMessage}`
        notifySuccess(message)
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

  // TODO: refactor this 'return' to use Stepper
  // Because it's the pattern used in other forms
  //
  // @see src/pages/Applications/Mutate/index.tsx
  // @see src/pages/Services/New/index.tsx
  // @see src/components/Forms/Steppers/index.tsx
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
          defaultValue={file?.key}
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
          defaultValue={file?.value}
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
