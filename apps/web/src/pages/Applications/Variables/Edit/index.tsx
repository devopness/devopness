import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, Controller } from 'react-hook-form'

import { useProjects } from '../../../../app/redux/projects'
import { useApplications } from '../../../../app/redux/applications'
import { useVariables } from '../../../../redux/variables'

import useFormError from '../../../../hooks/useFormError'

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

interface FormData {
  key: string;
  value: string;
  hidden: {
    label: string;
    value: boolean;
  }
}

const EditVariable = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)

  const { openedProject } = useProjects()
  const { openedApplication } = useApplications()
  const {
    fetchApplicationVariables,
    getVariable,
    openedVariable,
    updateApplicationVariable,
    resetVariableStateError,
    resetOpenedVariableData
  } = useVariables()

  const {
    handleSubmit,
    errors,
    control,
    setError,
    setValue,
    getValues
  } = useForm()

  const { error, success } = openedVariable

  const fieldList: string[] = Object.keys(getValues())
  useFormError(error, setError, fieldList, resetVariableStateError)

  const getParameter = (entryPoint: string): number => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
    return parameter
  }

  const variableId = getParameter('/variables/[0-9]+')

  const handleFormValues = (variableData: SdkModels.Variable) => {
    setValue('key', variableData.key)
    setValue('value', variableData.value)
    if (variableData.hidden) {
      setValue('hidden', { label: 'Hidden', value: true })
    } else {
      setValue('hidden', { label: 'Display', value: false })
    }
  }

  const onSubmit = (newData: FormData) => {
    if (openedVariable.data?.id) {
      const variableIdValue: number = openedVariable.data.id
      const variableUpdateData: SdkModels.VariableUpdate = {
        target: SdkModels.VariableTarget.AppConfigFile,
        type: SdkModels.VariableType.Variable,
        id: variableIdValue,
        application_id: openedApplication.data?.id,
        hidden: newData.hidden.value,
        key: newData.key,
        value: newData.value,
      }

      updateApplicationVariable(variableIdValue, variableUpdateData)
      setSubmitting(true)
    }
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

  useEffect(() => {
    if (openedVariable.data) {
      handleFormValues(openedVariable.data)
    }
  }, [openedVariable.data])

  useEffect(() => {
    if (variableId) {
      getVariable(variableId)
    }
    return () => {
      resetOpenedVariableData()
    }
  }, [variableId])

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
        <Controller
          control={control}
          as={<Input type='text' />}
          defaultValue={null}
          className={''}
          key='key'
          name='key'
          placeholder=''
          error={errors?.key}
          rules={{ required: true }}
        />

        <Label value='Value' />
        <Controller
          control={control}
          as={<TextArea />}
          defaultValue={null}
          className={''}
          type='text'
          key='value'
          name='value'
          placeholder=''
          disabled={openedVariable.data?.hidden || false}
          error={errors?.value}
          rules={{ required: true }}
        />

        <Label
          value='Value visibility'
          help
          helpValue={'We suggest to store sensible values ​​using the option of visibility hidden, with this option enabled we gonna stop showing, and even traffic,  this information in our web interface.'}
        />
        <Controller
          control={control}
          as={<Select />}
          key='hidden'
          name='hidden'
          defaultValue={null}
          isDisabled={openedVariable.data?.hidden || false}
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

export default EditVariable
