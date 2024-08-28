import React, { useState } from 'react'
import type { SubmitHandler, Validate } from 'react-hook-form'
import { FormProvider, Controller, useForm } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { useStaticResourceType } from '@hooks/static'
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
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import { useResource } from 'src/hooks/useResource'
import { useEnvironment } from 'src/services/hooks/environment/environment'
import usePipeline from 'src/services/hooks/pipeline'
import int from 'src/utils/int'

interface EditPipelineFormProps {
  resourceType: ResourceTypePlural
  pipelineId: string
  environmentId: string
  resourceId: string
  subResourceType?: Extract<ResourceTypePlural, 'subnets'>
  subResourceId?: string
  navigate: NavigateFn
}

function EditPipelineForm({
  pipelineId,
  resourceType,
  environmentId,
  resourceId,
  subResourceId,
  subResourceType,
  navigate,
}: EditPipelineFormProps) {
  const pipelineResourceId = subResourceId ?? resourceId
  const pipelineResourceType = subResourceType ?? resourceType
  const useFormMethods = useForm()
  const { register, formState, handleSubmit, setError, control } =
    useFormMethods
  const { triggerNotification } = useNotifications()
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

  const { data } = useStaticResourceType(pipelineResourceType)
  const backToResourceDetails = () => navigate('..')
  const operationOptions: OptionProps[] = data
    ? data.supported_operations.map(
        ({ operation_human_readable, operation }) => ({
          label: operation_human_readable || '',
          value: operation || '',
        })
      )
    : []
  const resource = useResource({
    resourceTypePlural: pipelineResourceType,
    resourceId: int(pipelineResourceId),
  })[pipelineResourceType]?.data

  const validateMaxParallelActions: Validate = (value) => {
    const minValue = 0
    const maxValue = 65535
    const parsedValue = Number(value || 0)
    const notInteger = !Number.isInteger(parsedValue)

    if (parsedValue < minValue) {
      return `Value must be greater than or equal to ${minValue}`
    }
    if (parsedValue > maxValue) {
      return `Value must be less than or equal to ${maxValue}`
    }
    if (notInteger) {
      return 'Value must be an integer'
    }
    return true
  }
  const submitForm: SubmitHandler<FormValues> = async ({
    name,
    maxParallelActions,
  }) => {
    const newPipelineData: SdkModels.PipelineUpdate = {
      id: Number(pipelineId),
      name,
      max_parallel_actions: int(maxParallelActions),
    }
    await modify.update(
      newPipelineData,
      () => {
        triggerNotification({ resourceType: 'pipeline', operation: 'edit' })
        mutate()
        backToResourceDetails()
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
    <FormProvider {...useFormMethods}>
      <Container>
        {formError && (
          <Alert
            type="error"
            alertDescription={formError}
          />
        )}
        <form onSubmit={handleSubmit(submitForm)}>
          <Text
            title="Edit Pipeline"
            subTitle={`Edit the pipeline of your ${formatResourceTypePluralToHumanReadable(pipelineResourceType)}.`}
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
          <Label
            value="Max parallel actions"
            helpValue="Maximum number of actions that can run in parallel for this pipeline.
        '0' means no limit of simultaneous actions.
        '1' means just a single action will be started at a time to run this pipeline.
        Must be between 0 and 65535."
            help
          />
          <Input
            type="number"
            name="maxParallelActions"
            min={0}
            max={65535}
            placeholder="0 (Unlimited), 1 (an action at a time) ... "
            error={formState.errors?.maxParallelActions}
            defaultValue={pipeline?.max_parallel_actions}
            inputref={register({ validate: validateMaxParallelActions })}
          />
          <GridButtons>
            <CancelButton>
              <Button
                type="button"
                buttonType="outlinedSecondary"
                onClick={backToResourceDetails}
                disabled={isLoading}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button
                type="submit"
                loading={isUpdating}
                disabled={isLoading}
              >
                CONFIRM
              </Button>
            </ConfirmButton>
          </GridButtons>
        </form>
      </Container>
    </FormProvider>
  )
}

export default EditPipelineForm
