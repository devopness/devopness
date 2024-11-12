import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'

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
import usePipeline from 'src/services/hooks/pipeline'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

interface NewPipelineFormProps {
  pipelineId: string
  navigate: NavigateFn
}

function NewPipelineStepForm({ pipelineId, navigate }: NewPipelineFormProps) {
  const { register, formState, handleSubmit, setError } = useForm()
  const { triggerNotification } = useNotifications()
  const { modify, mutate, isUpdating } = usePipeline(null)
  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)

  const backToPipelineStepList = () =>
    navigate(
      joinPaths([
        location.pathname as '/projects/:id/environments/:id/applications/:id/pipelines/:id/steps/add',
        '../..',
        '#steps',
      ])
    )

  const submitForm = async ({ name, command }: Record<string, any>) => {
    const newStep: SdkModels.StepPipelineCreate = {
      name,
      command,
      runner: SdkModels.PipelineStepRunnerName.Custom,
      run_as_user: 'devopness',
    }
    await modify.addStep(
      {
        pipelineId: int(pipelineId) as number,
        ...newStep,
      },
      () => {
        triggerNotification({ resourceType: 'step', operation: 'add' })
        mutate()
        backToPipelineStepList()
      },
      (error: any) => {
        if (error?.errors) {
          const parsedError = parseApiError(error)
          setFormError(parsedError.formError.apiMessage)
          setError(...parsedError.fieldError)
        } else {
          setFormError(String(error))
        }
      }
    )
  }

  return (
    <Container>
      {formError && (
        <Alert
          type="error"
          alertDescription={formError}
        />
      )}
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
            <Button
              type="submit"
              loading={isUpdating}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default NewPipelineStepForm
