import React, { useState } from 'react'
import {
  Container,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form-v7'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { Analytics } from 'src/helpers/Analytics'
import { formatTextToSingular } from 'src/helpers/format'
import { getResourceTypePluralFromUrl } from 'src/helpers/resourceType'
import { useNotifications } from 'src/hooks/notification'
import usePipeline from 'src/services/hooks/pipeline'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'

type MutatePipelineFormData = DetailsStepFormData

interface PipelineFormProps {
  resourceDetailsUrl: string
  resourceTypePlural: string | undefined
  resourceId: number | undefined
  pipelineId?: number
  mode: 'add' | 'edit'
}

function PipelineForm({
  resourceDetailsUrl,
  resourceTypePlural,
  resourceId,
  pipelineId,
  mode,
}: PipelineFormProps) {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const useFormMethods = useForm<MutatePipelineFormData>()
  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | null | undefined
  >(null)

  const isEditRoute = mode === 'edit'

  const {
    data: pipeline,
    create,
    update,
    isLoading: isLoadingPipeline,
    isSubmitting,
  } = usePipeline(isEditRoute ? pipelineId : undefined)

  const isLoading = isEditRoute ? isLoadingPipeline : false

  if (isLoading) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  const steppersData: StepperDataProps[] = [
    {
      label: 'Details',
      component: (
        <DetailsStep
          pipeline={pipeline}
          isEditRoute={isEditRoute}
        />
      ),
      validateFields: ['operation', 'name', 'max_parallel_actions'],
    },
  ]

  const onCancel = () => {
    if (isEditRoute) {
      navigate({ to: `${resourceDetailsUrl}/pipelines/${pipelineId}` })
    } else {
      navigate({ to: `${resourceDetailsUrl}#pipelines` })
    }
  }

  const onSubmit: SubmitHandler<MutatePipelineFormData> = async (data) => {
    const mutate = isEditRoute ? update : create

    mutate(
      {
        ...data,
        max_parallel_actions: int(data.max_parallel_actions),
        operation: data.operation.value,
        id: pipelineId,
        resourceType: formatTextToSingular(resourceTypePlural),
        resourceId,
      },
      ({ data: response }) => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: isEditRoute ? 'update' : 'create',
          name: 'pipeline',
          provider_name: 'Devopness',
          id: pipelineId ?? data.name,
        })
        triggerNotification({
          resourceType: 'pipeline',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (isEditRoute) {
          navigate({ to: `${resourceDetailsUrl}/pipelines/${pipelineId}` })
          return
        }

        if (isDefined(response)) {
          navigate({
            to: `${resourceDetailsUrl}/pipelines/${response.id}`,
          })
        } else {
          navigate({ to: `${resourceDetailsUrl}#pipelines` })
        }
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm<MutatePipelineFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppersData}
          onSubmit={onSubmit}
          onCancel={onCancel}
          error={formError}
          submitting={isSubmitting}
        />
      </FormProvider>
    </Container>
  )
}

export { PipelineForm }
