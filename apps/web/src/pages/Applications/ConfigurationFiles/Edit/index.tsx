import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, Controller } from 'react-hook-form'

import { useVariables } from 'src/redux/variables'

import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

import {
  Container,
  Alert,
  Text,
  Label,
  Input,
  TextArea,
  Select,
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

const EditVariable = ({ applicationId }: EditConfigFileProps) => {
  const { navigate, location } = useLocation()
  const { openedVariable, updateApplicationVariable, resetVariableStateError } =
    useVariables()

  const {
    formState,
    control,
    handleSubmit,
    register,
    setError,
    setValue,
    getValues,
  } = useForm()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(
    openedVariable.error,
    setError,
    fieldList,
    resetVariableStateError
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
    if (openedVariable.data && openedVariable.data.id) {
      const variableUpdateData: SdkModels.VariableUpdate = {
        id: openedVariable.data.id,
        target: SdkModels.VariableTarget.AppConfigFile,
        type: SdkModels.VariableType.Variable,
        application_id: Number(applicationId),
        hidden: newData.hidden.value,
        key: newData.key,
        value: newData.value,
      }

      updateApplicationVariable(openedVariable.data.id, variableUpdateData)
    }
  }

  const onCancel = (): void => {
    backToConfigFiles()
  }

  useEffect(() => {
    if (openedVariable.success) {
      backToConfigFiles()
    }
  }, [openedVariable.success])

  useEffect(() => {
    openedVariable.data && handleFormValues(openedVariable.data)
  }, [openedVariable.data])

  return (
    <Container noTopMargin>
      <Alert
        type="warning"
        alertDescription={`
        The files created, edited or removed are only updated in the
        application environment in the next deploy.
      `}
      />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title={`Easy control of your application's configuration files`}
          subTitle={`
              The environment variable is a dynamic name value that can affect the way your
              application behaves. With devopness you can manage these variables and can even
              hide these values for security.
            `}
        />

        <Label value="Key" />
        <Input
          type="text"
          key="key"
          name="key"
          error={formState.errors?.key}
          inputref={register({ required: true })}
        />

        <Label value="Value" />
        <TextArea
          type="text"
          key="value"
          name="value"
          placeholder=""
          error={formState.errors?.value}
          disabled={
            openedVariable.data ? Boolean(openedVariable.data.hidden) : false
          }
          inputref={register({ required: true })}
        />

        <Label
          value="Value visibility"
          help
          helpValue="This variable can be Hidden and for safety it cannot be modified. If you need to make it visible, you should choose the Display option."
        />
        <Controller
          control={control}
          render={({ ref, ...controllerProps }) => (
            <Select
              inputref={ref}
              options={[
                { label: 'Display', value: false },
                { label: 'Hidden', value: true },
              ]}
              error={formState.errors?.hidden}
              readOnly={openedVariable.data?.hidden || false}
              {...controllerProps}
            />
          )}
          key="hidden"
          name="hidden"
          rules={{ required: true }}
          defaultValue={null}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              disabled={openedVariable.loading}
              buttonType="outlinedSecondary"
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={openedVariable.loading || openedVariable.data?.hidden}
              loading={openedVariable.loading}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default EditVariable
