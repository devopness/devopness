import React, { useState } from 'react'
import type { SubmitHandler, Validate } from 'react-hook-form'
import { FormProvider, Controller, useForm } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { useStaticResourceType } from '@hooks/static'
import type { NavigateFn } from '@reach/router'
import path from 'path'

import type { FormValues } from '../types'
import { CancelButton, ConfirmButton, GridButtons } from './styled'
import type { OptionProps } from 'src/components/Forms'
import {
  Alert,
  Button,
  Container,
  Input,
  Label,
  Select,
  Text,
} from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import { useResource } from 'src/hooks/useResource'
import { useEnvironment } from 'src/services/hooks/environment/environment'
import { usePipelinesByResource } from 'src/services/hooks/pipelinesByResource'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

interface NewPipelineFormProps {
  resourceType: ResourceTypePlural
  resourceId: string
  environmentId: string
  subResourceType?: Extract<ResourceTypePlural, 'subnets'>
  subResourceId?: string
  navigate: NavigateFn
}

function NewPipelineForm({
  resourceType,
  resourceId,
  environmentId,
  subResourceId,
  subResourceType,
  navigate,
}: NewPipelineFormProps) {
  const pipelineResourceId = subResourceId ?? resourceId
  const pipelineResourceType = subResourceType ?? resourceType
  const useFormMethods = useForm<FormValues>()
  const { register, formState, handleSubmit, setError, control } =
    useFormMethods
  const { triggerNotification } = useNotifications()
  const { create, mutate, isCreating } = usePipelinesByResource({
    resourceType: pipelineResourceType,
    resourceId: undefined,
  })
  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)
  const { environment, isLoading: isLoadingEnvironment } = useEnvironment(
    Number(environmentId)
  )
  const { data } = useStaticResourceType(pipelineResourceType)
  const backToResourceDetails = () => navigate(path.join('..', '..'))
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
    operation,
    maxParallelActions,
  }) => {
    const newPipeline: SdkModels.PipelineCreate = {
      name,
      operation: operation.value,
      max_parallel_actions: int(maxParallelActions),
    }

    try {
      await create(
        {
          resource: pipelineResourceType,
          resourceId: int(pipelineResourceId) ?? 0,
          pipeline: newPipeline,
        },
        ({ data }) => {
          triggerNotification({ resourceType: 'pipeline', operation: 'add' })
          mutate()
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/:resourceTypePlural/:id/pipelines/add',
              '../',
              String(data.id) as ':pipelineId',
            ])
          )
        },
        (error) => {
          const parsedError = parseApiError(error)
          const allowedFields: string[] = [
            'name',
            'operation',
          ] as (keyof FormValues)[]

          setFormError(parsedError.formError.apiMessage)
          if (allowedFields.includes(parsedError.fieldError[0]))
            setError(...parsedError.fieldError)
        }
      )
    } catch (error: any) {
      setFormError(String(error))
    }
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
            title="Customize your pipeline with scripts"
            subTitle={`Include custom steps to run your own scripts, set the execution order and the user account under
          which the pipeline step will run, so you can fully automate your ${pipelineResourceType} deploy process.`}
          />

          <Label value="Name" />
          <Input
            type="text"
            name="name"
            error={formState.errors?.name}
            inputref={register({ required: true })}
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
                {...controllerProps}
              />
            )}
            key="operation"
            name="operation"
            placeholder="Select..."
            rules={{ required: true }}
            defaultValue={null}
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
            inputref={register({ validate: validateMaxParallelActions })}
          />
          <GridButtons>
            <CancelButton>
              <Button
                type="button"
                buttonType="outlinedSecondary"
                onClick={backToResourceDetails}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button
                type="submit"
                loading={isCreating}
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

export default NewPipelineForm
