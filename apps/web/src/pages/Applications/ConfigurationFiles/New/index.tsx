import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'

import { useForm, Controller } from 'react-hook-form'

import { useConfigFiles } from 'src/redux/configuration-files'

import {
  Container,
  Text,
  TextArea,
  Label,
  Input,
  Select,
  Button,
} from 'src/components/Forms'

import { GridButtons, CancelButton, ConfirmButton } from './styled'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

interface ConfigFileFormProps {
  projectId: string
  environmentId: string
  applicationId: string
}

const ConfigFileForm = ({
  projectId,
  environmentId,
  applicationId,
}: ConfigFileFormProps) => {
  const { navigate } = useLocation()
  const { configFiles, addConfigFileToApplication, resetConfigFileStateError } =
    useConfigFiles()

  const { handleSubmit, register, formState, control, setError, getValues } =
    useForm()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(
    configFiles.error,
    setError,
    fieldList,
    resetConfigFileStateError
  )

  const onSubmit = (newData: Record<string, any>) => {
    addConfigFileToApplication(Number(applicationId), {
      target: SdkModels.VariableTarget.ResourceConfigFile,
      type: SdkModels.VariableType.File,
      key: newData.key,
      value: newData.value,
      hidden: false,
    })
  }

  const onCancel = (): void => {
    navigate(
      `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/files/`
    )
  }

  useEffect(() => {
    if (configFiles.success) {
      navigate(
        `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/files/`
      )
    }
  }, [configFiles.success])

  return (
    <Container>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title={`Copy and paste multiple environment variables from a configuration file`}
          subTitle={`
            Your file will be registered from the application root directory,
            and a new deployment is required for your changes to take effect.
            You can paste the contents of a configuration file (e.g.: ".cnf", ".env", ".toml", ".yaml")
            or any other file that you want to be deployed to your application directory.
            A new deployment is required for your changes to take effect.
          `}
        />

        <Label
          value="File"
          help
          helpValue={`
            The file will be deployed to its relative path under the application root directory.
            If an existing file with the exact same path and name already exists in your
            application repository, its content will be replaced by the value defined here.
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
              disabled={configFiles.loading}
              buttonType="outlinedSecondary"
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={configFiles.loading}
              loading={configFiles.loading}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default ConfigFileForm
