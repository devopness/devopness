import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import { Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useNetworkRule } from 'src/services/hooks/networkRule'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type FormData = DetailsStepFormData

type MutateNetworkRuleParams = Pick<
  RouteParams,
  'environmentId' | 'networkRuleId'
>

function MutateNetworkRule() {
  const { location } = useLocation()
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const { environmentId, networkRuleId } = useParams<MutateNetworkRuleParams>()
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const {
    data: networkRule,
    update,
    add,
    isMutating,
    isLoading: isLoadingNetworkRule,
  } = useNetworkRule(int(networkRuleId))

  const useFormMethods = useForm<FormData>({
    mode: 'onBlur',
  })

  const isEditRoute = isDefined(networkRuleId)
  const isLoading = isEditRoute && isLoadingNetworkRule

  const onSubmit: SubmitHandler<FormData> = (formData) => {
    const handleMutate = isEditRoute ? update : add

    handleMutate(
      {
        ...formData,
        environmentId: int(environmentId),
        id: int(networkRuleId),
        direction: formData?.direction?.value,
        protocol: formData.protocol.value.protocol,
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
      ({ data: response }) => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: isEditRoute ? 'update' : 'create',
          name: 'network-rule',
          provider_name: 'Devopness',
          id: isDefined(response?.id)
            ? response.id
            : (networkRuleId ?? formData.name),
        })
        triggerNotification({
          resourceType: 'network-rule',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (
          !isEditRoute &&
          isDefined(linkedResourceType) &&
          isDefined(linkedResourceId)
        ) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/network-rules/add',
              '../..',
              `${linkedResourceType}s` as ':resourceType',
              String(linkedResourceId) as ':resourceId',
              '#network-rules',
            ])
          )
          return
        }

        if (isEditRoute) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/network-rules/:networkRuleId/edit',
              '../',
            ])
          )
        }

        navigate(
          joinPaths(
            isDefined(response?.id)
              ? [
                  location.pathname as '/projects/:id/environments/:id/network-rules/add',
                  '../',
                  String(response.id) as ':credentialId',
                ]
              : [
                  location.pathname as '/projects/:id/environments/:id/network-rules/add',
                  '../',
                ]
          )
        )
      },
      (error) => setFormError(error)
    )
  }

  const onCancel = () => {
    const pathToRedirect =
      location.state?.previous_pathname ??
      joinPaths([
        location.pathname as `/projects/:id/environments/:id/network-rules/${'add' | ':resourceId/edit'}`,
        '../',
      ])
    navigate(pathToRedirect)
  }

  const steppers: StepperDataProps<FormData>[] = [
    {
      label: 'Details',
      component: <DetailsStep networkRule={networkRule} />,
      validateFields: [
        'name',
        'direction',
        'protocol',
        'cidr_block',
        'port',
      ],
    },
  ]

  if (isLoading) {
    return (
      <Container noTopMargin>
        <Loading />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider<FormData> {...useFormMethods}>
        <Steppers<FormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isMutating}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { MutateNetworkRule }
export type { FormData }
