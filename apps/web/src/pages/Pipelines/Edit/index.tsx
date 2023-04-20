import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { CancelButton, ConfirmButton, GridButtons } from './styled'
import {
  Container,
  Alert,
  Label,
  Input,
  Button,
  Text,
} from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import {
  PipelineResourceTypes,
  PIPELINE_RESOURCE_TYPES,
} from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import { useApplication } from 'src/services/hooks/application/application'
import { useEnvironment } from 'src/services/hooks/environment/environment'
import usePipeline from 'src/services/hooks/pipeline'

interface EditPipelineFormProps {
  resource: keyof PipelineResourceTypes
  pipelineId: string
  environmentId: string
  resourceId: string
}

const EditPipelineForm = ({
  pipelineId,
  resource,
  environmentId,
  resourceId,
}: EditPipelineFormProps) => {
  const { register, formState, handleSubmit, setError } = useForm()
  const { notifySuccess } = useNotifications()
  const { navigate } = useLocation()
  const {
    data: pipeline,
    modify,
    mutate,
    isLoading,
    isUpdating,
  } = usePipeline(Number(pipelineId))
  const [formError, setFormError] = useState<string | null>(null)
  const { environment, isLoading: isLoadingEnvironment } = useEnvironment(
    Number(environmentId)
  )
  const { application, isLoading: isLoadingApplication } = useApplication(
    Number(resourceId)
  )

  const backToPipelinesList = () => navigate(`../../`)

  const submitForm = async ({ name }: Record<string, any>) => {
    const newPipeline: SdkModels.Pipeline = {
      ...pipeline,
      id: Number(pipelineId),
      name,
    }

    try {
      await modify.update(Number(pipelineId), newPipeline, () => {
        notifySuccess('Updated pipeline')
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

  if (isLoadingEnvironment || isLoadingApplication) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

  return (
    <Container>
      {formError && <Alert type="error" alertDescription={formError} />}
      <form onSubmit={handleSubmit(submitForm)}>
        <Text
          title="Edit Pipeline"
          subTitle={`Edit the pipeline of your ${PIPELINE_RESOURCE_TYPES[resource]}.`}
        />

        <Label value="Name" />
        <Input
          type="text"
          name="name"
          error={formState.errors?.name}
          inputref={register({ required: true })}
          defaultValue={pipeline?.name}
          placeholder={`deploy ${environment?.name} ${application?.name}`}
        />
        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              buttonType="outlinedSecondary"
              onClick={backToPipelinesList}
              disabled={isLoading}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button type="submit" loading={isUpdating} disabled={isLoading}>
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default EditPipelineForm
