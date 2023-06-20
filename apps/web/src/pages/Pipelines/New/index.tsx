import React, { useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'

import { CancelButton, ConfirmButton, GridButtons } from './styled'
import {
  Alert,
  Button,
  Container,
  Input,
  Label,
  OptionProps,
  Select,
  Text,
} from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import {
  PipelineResourceTypes,
  ResourceTypeMapper,
} from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import { useResource } from 'src/hooks/useResource'
import { useEnvironment } from 'src/services/hooks/environment/environment'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import int from 'src/utils/int'

interface NewPipelineFormProps {
  resourceType: keyof PipelineResourceTypes
  resourceId: string
  environmentId: string
  navigate: NavigateFn
}

const resourceTypeMapper: ResourceTypeMapper = {
  applications: SdkModels.ResourceType.Application,
  'network-rules': SdkModels.ResourceType.NetworkRule,
  'ssh-keys': SdkModels.ResourceType.SshKey,
  'ssl-certificates': SdkModels.ResourceType.SslCertificate,
  cronjobs: SdkModels.ResourceType.Cronjob,
  daemons: SdkModels.ResourceType.Daemon,
  servers: SdkModels.ResourceType.Server,
  services: SdkModels.ResourceType.Service,
}

type FormValues = {
  name: string
  operation: OptionProps
}

const NewPipelineForm = ({
  resourceType,
  resourceId,
  environmentId,
  navigate,
}: NewPipelineFormProps) => {
  const { register, formState, handleSubmit, setError, control } =
    useForm<FormValues>()
  const { notifySuccess } = useNotifications()
  const { create, mutate, isCreating } = usePipelinesByResource(
    resourceType,
    null,
    null
  )
  const [formError, setFormError] = useState<string | null>(null)
  const { environment, isLoading: isLoadingEnvironment } = useEnvironment(
    Number(environmentId)
  )
  const { data } = useStaticResourceType(resourceTypeMapper[resourceType])
  const backToPipelinesList = () => navigate(`../`)
  const operationOptions: OptionProps[] = data
    ? data.supported_operations.map(
        ({ operation_human_readable, operation }) => ({
          label: operation_human_readable || '',
          value: operation || '',
        })
      )
    : []
  const resource = useResource({
    resourceType: resourceType,
    resourceId: int(resourceId),
  })[resourceType]?.data

  const submitForm: SubmitHandler<FormValues> = async ({ name, operation }) => {
    const newPipeline: SdkModels.PipelineCreate = {
      name,
      operation: operation.value,
    }

    try {
      await create(
        {
          resource: resourceType,
          resourceId: int(resourceId) ?? 0,
          pipeline: newPipeline,
        },
        () => {
          notifySuccess('Pipeline created successfully')
          mutate()
          backToPipelinesList()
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
    <Container>
      {formError && <Alert type="error" alertDescription={formError} />}
      <form onSubmit={handleSubmit(submitForm)}>
        <Text
          title="Customize your pipeline with scripts"
          subTitle={`Include custom steps to run your own scripts, set the execution order and the user account under
          which the pipeline step will run, so you can fully automate your ${resourceType} deploy process.`}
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
