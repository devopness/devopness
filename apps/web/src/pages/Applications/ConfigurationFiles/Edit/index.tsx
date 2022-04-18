import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm } from 'react-hook-form'

import { useConfigFiles } from 'src/redux/configuration-files'

import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

import {
  Container,
  Text,
  Label,
  Input,
  TextArea,
  Button,
} from 'src/components/Forms'

import { GridButtons, CancelButton, ConfirmButton } from './styled'

interface ConfigFileFormData {
  key: string
  value: string
  hidden: {
    label: string
    value: boolean
  }
}

interface EditConfigFileProps {
  applicationId: string
}

const EditConfigFile = ({ applicationId }: EditConfigFileProps) => {
  const { navigate, location } = useLocation()
  const {
    openedConfigFile,
    resetConfigFileStateError,
    updateApplicationConfigFile,
  } = useConfigFiles()

  const { formState, handleSubmit, register, setError, setValue, getValues } =
    useForm()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(
    openedConfigFile.error,
    setError,
    fieldList,
    resetConfigFileStateError
  )

  const handleFormValues = (configFileData: SdkModels.Variable) => {
    setValue('key', configFileData.key)
    setValue('value', configFileData.value)

    if (configFileData.hidden) {
      setValue('hidden', { label: 'Hidden', value: true })
    } else {
      setValue('hidden', { label: 'Display', value: false })
    }
  }

  const backToConfigFiles = () => {
    const { previous_search, previous_pathname } = location.state
    if (previous_pathname) {
      navigate(previous_pathname + previous_search)
    } else {
      const backVariableList = '../../'
      navigate(backVariableList)
    }
  }

  const onSubmit = (newData: ConfigFileFormData) => {
    if (openedConfigFile.data && openedConfigFile.data.id) {
      const configFileUpdateData: SdkModels.VariableUpdate = {
        id: openedConfigFile.data.id,
        target: SdkModels.VariableTarget.AppConfigFile,
        type: SdkModels.VariableType.File,
        application_id: Number(applicationId),
        hidden: false,
        key: newData.key,
        value: newData.value,
      }

      updateApplicationConfigFile(
        openedConfigFile.data.id,
        configFileUpdateData
      )
    }
  }

  const onCancel = (): void => {
    backToConfigFiles()
  }

  useEffect(() => {
    if (openedConfigFile.success) {
      backToConfigFiles()
    }
  }, [openedConfigFile.success])

  useEffect(() => {
    openedConfigFile.data && handleFormValues(openedConfigFile.data)
  }, [openedConfigFile.data])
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
            openedConfigFile.data
              ? Boolean(openedConfigFile.data.hidden)
              : false
          }
          inputref={register({ required: true })}
        />

        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              disabled={openedConfigFile.loading}
              buttonType="outlinedSecondary"
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={
                openedConfigFile.loading || openedConfigFile.data?.hidden
              }
              loading={openedConfigFile.loading}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default EditConfigFile
