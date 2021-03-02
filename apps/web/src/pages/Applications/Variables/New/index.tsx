import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'

import { useForm, Controller } from 'react-hook-form'

import { useProjects } from '../../../../app/redux/projects'
import { useApplications } from '../../../../app/redux/applications'
import { useVariables } from '../../../../redux/variables'

import {
  Container,
  Alert,
  Text,
  Label,
  Input,
  TextArea,
  Select,
  Button,
} from '../../../../components/Forms'

import {
  GridButtons,
  CancelButton,
  ConfirmButton,
} from './styled'
import useFormError from 'src/hooks/useFormError'

const NewVariable = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)

  const { openedProject } = useProjects()
  const { openedApplication } = useApplications()
  const {
    addVariableToApplication,
    fetchApplicationVariables,
    variables,
    resetVariableStateError
  } = useVariables()

  const {
    handleSubmit,
    register,
    errors,
    control,
    setError,
    getValues
  } = useForm()

  const { error, success } = variables

  const fieldList: string[] = Object.keys(getValues())
  useFormError(variables.error, setError, fieldList, resetVariableStateError)

  const onSubmit = (newData: Record<string, any>) => {
    addVariableToApplication({
      target: SdkModels.VariableTarget.AppConfigFile,
      type: SdkModels.VariableType.Variable,
      key: newData.key,
      value: newData.value,
      hidden: newData.hidden.value,
    })
    setSubmitting(true)
  }

  const onCancel = (event: any): void => {
    event.preventDefault()
    navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data?.id}/variables/`)
  }

  useEffect(() => {
    if (success) {
      fetchApplicationVariables()
      navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data?.id}/variables/`)
    }

    setSubmitting(false)
  }, [error, success])

  return (
    <Container noTopMargin>
      <Alert type='warning' alertDescription={`
          The variables created, edited or removed are only updated in the
          application environment in the next deploy.
        `} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title={`Easy control of your application's environment variables`}
          subTitle={`
              The environment variable is a dynamic name value that can affect the way your
              application behaves. With devopness you can manage these variables and can even
              hide these values for security.
            `}
        />

        <Label value='Key' />
        <Input
          className={''}
          type='text'
          key='key'
          name='key'
          placeholder=''
          error={errors?.key}
          inputref={register({ required: true })}
        />

        <Label value='Value' />
        <TextArea
          className={''}
          type='text'
          key='value'
          name='value'
          placeholder=''
          error={errors?.value}
          inputref={register({ required: true })}
        />

        <Label
          value='Value visibility'
          help
          helpValue='We suggest to store sensible values ​​using the option of visibility hidden, with this option enabled we gonna stop showing, and even traffic,  this information in our web interface.'
        />
        <Controller
          control={control}
          as={<Select />}
          key='hidden'
          name='hidden'
          defaultValue={null}
          options={[
            { label: 'Hidden', value: true },
            { label: 'Display', value: false },
          ]}
          error={errors?.hidden}
          rules={{ required: true }}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type='button'
              disabled={submitting}
              buttonType='outlinedSecondary'
              onClick={(event) => onCancel(event)}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button type='submit' loading={submitting}>
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default NewVariable
