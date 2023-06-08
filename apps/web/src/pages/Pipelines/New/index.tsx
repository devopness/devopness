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
import LoadingForm from 'src/components/Forms/Loading'
import { PipelineResourceTypes } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import { useApplication } from 'src/services/hooks/application/application'
import { useEnvironment } from 'src/services/hooks/environment/environment'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'
import int from 'src/utils/int'

interface NewPipelineFormProps {
  resource: keyof PipelineResourceTypes
  resourceId: string
  environmentId: string
}

const NewPipelineForm = ({
  resource,
  resourceId,
  environmentId,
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
  const { environment, isLoading: isLoadingEnvironment } = useEnvironment(
    Number(environmentId)
  )
  const { application, isLoading: isLoadingApplication } = useApplication(
    Number(resourceId)
  )

  const backToPipelinesList = () => navigate(`../`)

  const submitForm = async ({ name, operation = '' }: Record<string, any>) => {
    const newPipeline: SdkModels.PipelineCreate = {
      name,
      operation,
    }

    try {
      await create(
        {
          resource,
          resourceId: int(resourceId) as number,
          pipeline: newPipeline,
        },
        () => {
          notifySuccess('Pipeline created successfully')
          mutate()
          backToPipelinesList()
        }
      )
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
          placeholder={`deploy ${environment?.name} ${application?.name}`}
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
