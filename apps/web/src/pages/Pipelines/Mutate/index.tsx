import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import { Container, Steppers } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { paths } from 'src/constants/routes'
import { Analytics } from 'src/helpers/Analytics'
import { formatTextToSingular } from 'src/helpers/format'
import {
  getResourceIdFromUrl,
  getResourceTypePluralFromUrl,
} from 'src/helpers/resourceType'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import usePipeline from 'src/services/hooks/pipeline'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type MutatePipelineFormData = DetailsStepFormData

function MutatePipeline() {
  const { navigate } = useLocation()
  const { triggerNotification } = useNotifications()
  const useFormMethods = useForm<MutatePipelineFormData>()
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  const currentPathname = location.pathname as
    | (typeof paths.environments.pipelines.new)[number]
    | (typeof paths.environments.pipelines.edit)[number]
  const resourceTypePlural = getResourceTypePluralFromUrl(location.pathname)
  const resourceId = getResourceIdFromUrl(resourceTypePlural, location.pathname)
  const pipelineId = getResourceIdFromUrl('pipelines', location.pathname)
  const isEditRoute = !!pipelineId

  const {
    data: pipeline,
    create,
    update,
    isLoading: isLoadingPipeline,
    isSubmitting,
  } = usePipeline(int(pipelineId))

  const isLoading = isEditRoute ? isLoadingPipeline : false

  if (isLoading) {
    return (
      <Container>
        <LoadingForm />
      </Container>
    )
  }

  const steppersData: StepperDataProps<MutatePipelineFormData>[] = [
    {
      label: 'Details',
      component: (
        <DetailsStep
          pipeline={pipeline}
          isEditRoute={isEditRoute}
        />
      ),
      validateFields: [
        'operation',
        'name',
        'max_parallel_actions',
      ],
    },
  ]

  const onCancel = () => {
    const pipelinesTab = joinPaths([
      currentPathname as Extract<typeof currentPathname,
        `${string}/add`>,
      '../..',
      '#pipelines',
    ])
    const pipelineDetails = joinPaths([
      currentPathname as Extract<typeof currentPathname,
        `${string}/edit`>,
      '../',
    ])

    const pathToRedirect = isEditRoute ? pipelineDetails : pipelinesTab

    navigate(pathToRedirect)
  }

  const onSubmit: SubmitHandler<MutatePipelineFormData> = async (data) => {
    const mutate = isEditRoute ? update : create

    mutate(
      {
        ...data,
        max_parallel_actions: int(data.max_parallel_actions),
        operation: data.operation.value,
        id: int(pipelineId),
        resourceType: formatTextToSingular(resourceTypePlural),
        resourceId: int(resourceId),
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
          const pipelineDetails = joinPaths([
            currentPathname as Extract<typeof currentPathname,
              `${string}/edit`>,
            '../',
          ])
          navigate(pipelineDetails)
          return
        }

        const resourceDetails = joinPaths([
          currentPathname as Extract<typeof currentPathname,
            `${string}/add`>,
          '../..',
        ])

        navigate(
          joinPaths(
            isDefined(response)
              ? [
                  resourceDetails,
                  'pipelines',
                  String(response.id) as ':pipelineId',
                ]
              : [
                  resourceDetails,
                  '#pipelines',
                ]
          )
        )
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<MutatePipelineFormData>
          useFormMethods={useFormMethods}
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

export { MutatePipeline }
