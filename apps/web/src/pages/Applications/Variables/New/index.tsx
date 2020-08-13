import React, { useEffect, useState, ChangeEvent } from 'react'
import { navigate } from '@reach/router'

import { useForm, Controller } from 'react-hook-form'

import { useProjects } from '../../../../app/redux/projects'
import { useApplications } from '../../../../app/redux/applications'
import { useVariables } from '../../../../app/redux/variables'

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

const NewVariable = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)

  const { openedProject } = useProjects()
  const { openedApplication } = useApplications()
  const { addVariableToApplication, fetchApplicationVariables, variables } = useVariables()

  const {
    handleSubmit,
    register,
    errors,
    control
  } = useForm()

  const { error, success } = variables

  const onSubmit = (newData: Record<string, any>) => {
    addVariableToApplication({
      'key': newData.key,
      'value': newData.value,
      'target': 'app-config-file',
      'type': 'variable',
      'hidden': newData.visibility.value,
    })
    setSubmitting(true)
  }

  const onCancel = (event: ChangeEvent<HTMLInputElement>): void => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/applications/${openedApplication?.id}/variables/`)
  }

  useEffect(() => {
    if (success) {
      fetchApplicationVariables()
      navigate(`/projects/${openedProject.id}/applications/${openedApplication?.id}/variables/`)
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
            helpValue={`
              We suggest to store sensible values ​​using the option of visibility hidden,
              with this option enabled we gonna stop showing, and even traffic,  this information
              in our web interface.
            `}
          />
          <Controller
            as={<Select />}
            key='visibility'
            name='visibility'
            defaultValue={{ label: 'Hidden', value: true }}
            options={[
              { label: 'Hidden', value: true },
              { label: 'Display', value: false },
            ]}
            error={errors?.application_type}
            rules={{ required: true }}
            control={control}
          />
          <GridButtons>
            <CancelButton>
              <Button
                type='button'
                disabled={submitting}
                buttonType='outlinedSecondary'
                onClick={(event: ChangeEvent<HTMLInputElement>) => onCancel(event)}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button
                onClick={() => {}}
                type='submit'
                loading={submitting}
              >
                CONFIRM
              </Button>
            </ConfirmButton>
          </GridButtons>
        </form>
      </Container>
  )
}

export default NewVariable
