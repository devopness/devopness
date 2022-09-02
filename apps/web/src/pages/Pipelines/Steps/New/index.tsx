import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { CancelButton, ConfirmButton, GridButtons } from './styled'
import {
  Alert,
  Label,
  Text,
  Button,
  Container,
  Input,
} from 'src/components/Forms'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import usePipeline from 'src/services/hooks/pipeline'

interface NewPipelineFormProps {
  pipelineId: string
}

const NewPipelineStepForm = ({ pipelineId }: NewPipelineFormProps) => {
  const { register, formState, handleSubmit, setError } = useForm()
  const { notifySuccess } = useNotifications()
  const { navigate, location } = useLocation()
  const { modify, mutate, isUpdating } = usePipeline(null)
  const [formError, setFormError] = useState<string | null>(null)

  const backToPipelineStepList = () => {
    const { previous_pathname } = location.state
    if (previous_pathname) {
      navigate(previous_pathname)
    } else {
      const backToApplicationDetails = '../'
      navigate(backToApplicationDetails)
    }
  }

  const submitForm = async ({ name, command }: Record<string, any>) => {
    const newStep: SdkModels.PipelineStepCreate = {
      name,
      command,
      runner: SdkModels.PipelineStepRunnerName.Custom,
      run_as_user: 'devopness',
    }

    try {
      await modify.addStep(Number(pipelineId), newStep, () => {
        notifySuccess('New pipeline step added')
        mutate()
        backToPipelineStepList()
      })
    } catch (error: any) {
      if (error?.errors) {
        const parsedError = parseApiError(error)
        setFormError(parsedError.formError.apiMessage)
        setError(...parsedError.fieldError)
      } else {
        setFormError(String(error))
      }
    }
  }

  return (
    <Container>
      {formError && <Alert type="error" alertDescription={formError} />}
      <form onSubmit={handleSubmit(submitForm)}>
        <Text
          title="Customize your pipeline with scripts"
          subTitle="Include your own scripts, order of execution and run user for automate
              your application deploy process."
        />

        <Label value="Name" />
        <Input
          type="text"
          name="name"
          placeholder="Step name"
          error={formState.errors?.name}
          inputref={register({ required: true })}
        />
        <Label value="Command" />
        <Input
          type="text"
          name="command"
          placeholder='e.g. echo "start application"'
          error={formState.errors?.command}
          inputref={register({ required: true })}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              buttonType="outlinedSecondary"
              onClick={backToPipelineStepList}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button type="submit" loading={isUpdating}>
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default NewPipelineStepForm
