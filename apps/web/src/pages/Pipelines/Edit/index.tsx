import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { Controller, useForm } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'

import type { FormValues } from '../types'
import { CancelButton, ConfirmButton, GridButtons } from './styled'
import type { OptionProps } from 'src/components/Forms'
import {
  Container,
  Alert,
  Label,
  Input,
  Button,
  Text,
  Select,
} from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { PipelineResourceTypes } from 'src/constants/resourceTypes'
import {
  PIPELINE_RESOURCE_TYPES,
  resourceTypeMapper,
} from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import { useResource } from 'src/hooks/useResource'
import { useEnvironment } from 'src/services/hooks/environment/environment'
import usePipeline from 'src/services/hooks/pipeline'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import int from 'src/utils/int'

interface EditPipelineFormProps {
  resourceType: keyof PipelineResourceTypes
  pipelineId: string
  environmentId: string
  resourceId: string
  subResourceType?: 'ssl-certificates'
  subResourceId?: string
  navigate: NavigateFn
}

const EditPipelineForm = ({
  pipelineId,
  resourceType,
  environmentId,
  resourceId,
  subResourceId,
  subResourceType,
  navigate,
}: EditPipelineFormProps) => {
  const pipelineResourceId = subResourceId ?? resourceId
  const pipelineResourceType = subResourceType ?? resourceType
  const { register, formState, handleSubmit, setError, control } = useForm()
  const { notifySuccess } = useNotifications()
  const {
    data: pipeline,
    modify,
    mutate,
    isLoading,
    isUpdating,
  } = usePipeline(Number(pipelineId))
  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)
  const { environment, isLoading: isLoadingEnvironment } = useEnvironment(
    Number(environmentId)
  )

  const { data } = useStaticResourceType(
    resourceTypeMapper[pipelineResourceType]
  )
  const backToPipelinesList = () => navigate(`../../`)
  const operationOptions: OptionProps[] = data
    ? data.supported_operations.map(
        ({ operation_human_readable, operation }) => ({
          label: operation_human_readable || '',
          value: operation || '',
        })
      )
    : []
  const resource = useResource({
    resourceType: pipelineResourceType,
    resourceId: int(pipelineResourceId),
  })[pipelineResourceType]?.data

  const submitForm: SubmitHandler<FormValues> = async ({ name }) => {
    const newPipelineData: SdkModels.Pipeline = {
      ...pipeline,
      id: Number(pipelineId),
      name,
    }
    await modify.update(
      newPipelineData,
      () => {
        notifySuccess('Updated pipeline')
        mutate()
        backToPipelinesList()
      },
      (error) => {
        if (error) {
          const parsedError = parseApiError(error)
          setFormError(parsedError.formError.apiMessage)
          setError(...parsedError.fieldError)
        } else {
          setFormError(String(error))
        }
      }
    )
  }

  if (isLoadingEnvironment) {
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
          subTitle={`Edit the pipeline of your ${PIPELINE_RESOURCE_TYPES[pipelineResourceType]}.`}
        />

        <Label value="Name" />
        <Input
          type="text"
          name="name"
          error={formState.errors?.name}
          inputref={register({ required: true })}
          defaultValue={pipeline?.name}
          placeholder={`deploy ${environment?.name} ${resource?.name}`}
        />
        <Label value="Operation" />
        <Controller
          control={control}
          render={({ ref, ...controllerProps }) => (
            <Select
              inputref={ref}
              options={operationOptions}
              error={formState.errors?.operation}
              readOnly
              {...controllerProps}
            />
          )}
          key="operation"
          name="operation"
          placeholder="Select..."
          rules={{ required: true }}
          defaultValue={operationOptions.find(
            (option) => option.value === pipeline?.operation
          )}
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
