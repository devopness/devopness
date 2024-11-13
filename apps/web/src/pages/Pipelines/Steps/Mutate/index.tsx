import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { paths } from 'src/constants/routes'
import { Analytics } from 'src/helpers/Analytics'
import { getResourceIdFromUrl } from 'src/helpers/resourceType'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type MutatePipelineStepFormData = DetailsStepFormData

function MutatePipelineStep() {
  const { navigate } = useLocation()
  const { triggerNotification } = useNotifications()
  const useFormMethods = useForm<MutatePipelineStepFormData>({ mode: 'onBlur' })
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  const currentPathname = location.pathname as
    | (typeof paths.environments.pipelines.steps.new)[number]
    | (typeof paths.environments.pipelines.steps.edit)[number]
  const pipelineId = getResourceIdFromUrl('pipelines', currentPathname)
  const pipelineStepId = getResourceIdFromUrl('steps', currentPathname)
  const isEditRoute = !!pipelineStepId

  const {
    data: pipelineStep,
    isLoading,
    isSubmitting,
    create,
    update,
  } = usePipelineStep({
    pipelineId: int(pipelineId),
    stepId: int(pipelineStepId),
  })

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const steppersData: StepperDataProps<MutatePipelineStepFormData>[] = [
    {
      label: 'Details',
      component: <DetailsStep pipelineStep={pipelineStep} />,
      validateFields: [
        'name',
        'command',
      ],
    },
  ]

  const onCancel = () => {
    const pipelineStepsTab = joinPaths([
      currentPathname as Extract<typeof currentPathname,
        `${string}/add`>,
      '../..',
      '#steps',
    ])
    const pipelineStepDetails = joinPaths([
      currentPathname as Extract<typeof currentPathname,
        `${string}/edit`>,
      '../',
    ])

    const pathToRedirect = isEditRoute ? pipelineStepDetails : pipelineStepsTab

    navigate(pathToRedirect)
  }

  const onSubmit: SubmitHandler<MutatePipelineStepFormData> = async (data) => {
    const mutate = isEditRoute ? update : create

    mutate(
      {
        ...data,
        id: pipelineStep?.id ?? int(pipelineStepId),
        pipelineId: pipelineStep?.pipeline_id ?? int(pipelineId),
        runner: pipelineStep?.runner ?? SdkModels.PipelineStepRunnerName.Custom,
        run_as_user: pipelineStep?.run_as_user ?? 'devopness',
      },
      ({ data: response }) => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: isEditRoute ? 'update' : 'create',
          name: 'step',
          provider_name: 'Devopness',
          id: pipelineStepId ?? data.name,
        })
        triggerNotification({
          resourceType: 'credential',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (isEditRoute) {
          const pipelineStepDetails = joinPaths([
            currentPathname as Extract<typeof currentPathname,
              `${string}/edit`>,
            '../',
          ])
          navigate(pipelineStepDetails)
          return
        }

        const pipelineDetails = joinPaths([
          currentPathname as Extract<typeof currentPathname,
            `${string}/add`>,
          '../..',
        ])

        navigate(
          joinPaths(
            isDefined(response)
              ? [
                  pipelineDetails,
                  'steps',
                  String(response.id) as ':pipelineStepId',
                ]
              : [
                  pipelineDetails,
                  '#steps',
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
        <Steppers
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

export { MutatePipelineStep }
