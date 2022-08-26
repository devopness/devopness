import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { CancelButton, ConfirmButton, GridButtons } from './styled'
import {
  Alert,
  Button,
  Container,
  Input,
  Label,
  Text,
} from 'src/components/Forms'
import { PipelineResourceTypes } from 'src/constants/pipelinesResourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'

interface NewPipelineFormProps {
  projectId: string
  environmentId: string
  resource: keyof PipelineResourceTypes
  resourceId: string
}

const NewPipelineForm = ({
  projectId,
  environmentId,
  resource,
  resourceId,
}: NewPipelineFormProps) => {
  const { register, formState, handleSubmit, setError } = useForm()
  const { notifySuccess } = useNotifications()
  const { navigate } = useLocation()
  const { create, mutate, isCreating } = usePipelinesByResource(
    resource,
    null,
    null
  )
  const [formError, setFormError] = useState<string | null>(null)

  const backToPipelinesList = () =>
    navigate(
      `projects/${projectId}/environments/${environmentId}/${resource}/${resourceId}/pipelines/`
    )

  const submitForm = async ({ name }: Record<string, any>) => {
    const newPipeline: SdkModels.PipelineCreate = {
      name,
    }

    try {
      await create(resource, Number(resourceId), newPipeline, () => {
        notifySuccess('Pipeline created successfully')
        mutate()
        backToPipelinesList()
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
          error={formState.errors?.name}
          inputref={register({ required: true })}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              buttonType="outlinedSecondary"
              onClick={backToPipelinesList}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button type="submit" loading={isCreating}>
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default NewPipelineForm
