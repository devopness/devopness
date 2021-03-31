import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, Controller } from 'react-hook-form'

import { useVariables } from 'src/redux/variables'

import useFormError from 'src/hooks/useFormError'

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

interface VariableFormData {
  key: string
  value: string
  hidden: {
    label: string
    value: boolean
  }
}

interface EditVariableProps {
  projectId: string
  environmentId: string
  applicationId: string
}

const EditVariable = ({
  projectId,
  environmentId,
  applicationId,
}: EditVariableProps) => {
  const {
    openedVariable,
    updateApplicationVariable,
    resetVariableStateError,
  } = useVariables()

  const {
    handleSubmit,
    formState,
    control,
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

  const handleFormValues = (variableData: SdkModels.Variable) => {
    setValue('key', variableData.key)
    setValue('value', variableData.value)

    if (variableData.hidden) {
      setValue('hidden', { label: 'Hidden', value: true })
    } else {
      setValue('hidden', { label: 'Display', value: false })
    }
  }

  const onSubmit = (newData: VariableFormData) => {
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
    navigate(
      `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/variables/`
    )
  }

  useEffect(() => {
    if (openedVariable.success) {
      navigate(
        `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/variables/`
      )
    }
  }, [openedVariable.success])

  useEffect(() => {
    openedVariable.data && handleFormValues(openedVariable.data)
  }, [])

  return (
    <Container noTopMargin>
      <Alert
        type="warning"
        alertDescription={`
        The variables created, edited or removed are only updated in the
        application environment in the next deploy.
      `}
      />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title={`Easy control of your application's environment variables`}
          subTitle={`
              The environment variable is a dynamic name value that can affect the way your
              application behaves. With devopness you can manage these variables and can even
              hide these values for security.
            `}
        />

        <Label value="Key" />
        <Controller
          control={control}
          render={(props) => <Input type="text" {...props} />}
          key="key"
          name="key"
          error={formState.errors?.key}
          rules={{ required: true }}
          defaultValue={''}
        />

        <Label value="Value" />
        <Controller
          control={control}
          render={(props) => <TextArea {...props} />}
          type="text"
          key="value"
          name="value"
          disabled={
            openedVariable.data ? Boolean(openedVariable.data.hidden) : false
          }
          error={formState.errors?.value}
          rules={{ required: true }}
          defaultValue={''}
        />

        <Label
          value="Value visibility"
          help
          helpValue="We suggest to store sensible values ​​using the option of visibility hidden, with this option enabled we gonna stop showing, and even traffic,  this information in our web interface."
        />
        <Controller
          control={control}
          render={(controllerProps) => (
            <Select
              inputref={controllerProps.ref}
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
              disabled={openedVariable.loading}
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
