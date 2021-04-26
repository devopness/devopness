import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'

import { useForm, Controller } from 'react-hook-form'

import { useVariables } from 'src/redux/variables'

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
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'

interface VariableFormProps {
  projectId: string
  environmentId: string
  applicationId: string
}

const VariableForm = ({
  projectId,
  environmentId,
  applicationId,
}: VariableFormProps) => {
  const { navigate } = useLocation()
  const {
    variables,
    addVariableToApplication,
    resetVariableStateError,
  } = useVariables()

  const {
    handleSubmit,
    register,
    formState,
    control,
    setError,
    getValues,
  } = useForm()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(variables.error, setError, fieldList, resetVariableStateError)

  const onSubmit = (newData: Record<string, any>) => {
    addVariableToApplication(Number(applicationId), {
      target: SdkModels.VariableTarget.AppConfigFile,
      type: SdkModels.VariableType.Variable,
      key: newData.key,
      value: newData.value,
      hidden: newData.hidden.value,
    })
  }

  const onCancel = (): void => {
    navigate(
      `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/variables/`
    )
  }

  useEffect(() => {
    if (variables.success) {
      navigate(
        `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/variables/`
      )
    }
  }, [variables.success])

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
        <Input
          type="text"
          key="key"
          name="key"
          placeholder=""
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
          inputref={register({ required: true })}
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
              {...controllerProps}
            />
          )}
          key="hidden"
          name="hidden"
          rules={{ required: true }}
          defaultValue={{ label: 'Display', value: false }}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              disabled={variables.loading}
              buttonType="outlinedSecondary"
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={variables.loading}
              loading={variables.loading}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default VariableForm
