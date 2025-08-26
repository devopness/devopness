import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import BuildingStep from './BuildingStep'
import type { OptionProps } from 'src/components/Forms'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import { useService } from 'src/services/hooks/service'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

interface FormData {
  type: OptionProps<SdkModels.ServiceType>
  version: OptionProps<string>
}

type ServiceParams = Pick<RouteParams, 'environmentId'>

function ServiceForm() {
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const { environmentId } = useParams<ServiceParams>()
  const { navigate } = useLocation()
  const { triggerNotification } = useNotifications()
  const { create, isMutating: isCreating } = useService()
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<FormData>({
    mode: 'onBlur',
  })

  const onSubmit: SubmitHandler<FormData> = (formData) => {
    create(
      {
        environmentId: int(environmentId),
        type: formData.type.value,
        initial_state: SdkModels.ServiceInitialState.Started,
        version: formData.version.value,
        auto_start: true,
        linked_resources:
          isDefined(linkedResourceType) && isDefined(linkedResourceId)
            ? [
                {
                  resource_type: linkedResourceType,
                  resource_id: linkedResourceId,
                },
              ]
            : undefined,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'service',
          operation: 'add',
        })

        if (isDefined(linkedResourceType) && isDefined(linkedResourceId)) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/services/add',
              '../..',
              `${linkedResourceType}s` as ':resourceType',
              String(linkedResourceId) as ':resourceId',
              '#services',
            ])
          )
          return
        }

        navigate(
          joinPaths([
            location.pathname as '/projects/:id/environments/:id/services/add',
            '../',
            String(data.id) as ':resourceId',
          ])
        )
      },
      (error) => {
        const parsedError = parseApiError(error)
        setFormError({
          message: parsedError.formError.apiMessage,
          errors: error.errors,
        })
        useFormMethods.setError(...parsedError.fieldError)
      }
    )
  }

  const onCancel = (): void => {
    navigate(
      joinPaths([
        location.pathname as '/projects/:id/environments/:id/services/add',
        '../',
      ])
    )
  }

  const steppers: StepperDataProps<FormData>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: [
        'type',
        'version',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<FormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isCreating}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export default ServiceForm
