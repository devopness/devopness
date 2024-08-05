import React, { useEffect, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticNetworkRules } from '@hooks/static'
import { useNavigate, useParams } from '@reach/router'

import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import type { MutateNetworkRuleFormData } from 'src/pages/NetworkRules/New'
import { BuildingStep } from 'src/pages/NetworkRules/New'
import { useEnvironments } from 'src/redux/environments'
import useNetworkRule from 'src/services/hooks/networkRule'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import type { WithOptional } from 'src/utils/type-guards'

interface EditNetworkRuleProps {
  projectId: string
  environmentId: string
  networkRuleId: string
}

function EditNetworkRulesForm() {
  const { networkRuleId } = useParams<EditNetworkRuleProps>()
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { openedEnvironment } = useEnvironments()
  const {
    data,
    update: updateNetworkRule,
    isSubmitting,
  } = useNetworkRule(int(networkRuleId))
  const returnToNetworkRule = () =>
    navigate(
      joinPaths([
        location.pathname as '/projects/:projectId/environments/:environmentId/network-rules/:networkRuleId/edit',
        '../',
      ])
    )

  const { dataOptions } = useStaticNetworkRules()

  const useFormMethods = useForm<MutateNetworkRuleFormData>({
    defaultValues: {
      name: undefined,
      direction: undefined,
      protocol: undefined,
      cidr_block: undefined,
      port: undefined,
      environment: undefined,
    },
    mode: 'onBlur',
  })

  const onSubmit: SubmitHandler<
    WithOptional<MutateNetworkRuleFormData, 'direction'>
  > = (data) => {
    const networkModelData: SdkModels.NetworkRuleUpdate = {
      id: Number(networkRuleId),
      name: data.name,
      direction:
        data?.direction?.value || SdkModels.NetworkRuleDirection.Inbound,
      protocol: data.protocol.value.protocol,
      cidr_block: data.cidr_block,
    }

    updateNetworkRule(
      Number(networkRuleId),
      networkModelData,
      () => {
        triggerNotification({
          resourceType: 'network-rule',
          operation: 'edit',
        })
        navigate(
          joinPaths([
            location.pathname as '/projects/:id/environments/:id/network-rules/:id/edit',
            '../',
          ])
        )
      },
      (error) => setFormError(error)
    )
  }

  const onCancel = () => returnToNetworkRule()

  const steppers: StepperDataProps<MutateNetworkRuleFormData>[] = [
    {
      label: 'Building',
      component: (
        <BuildingStep
          readOnly={{ port: true }}
          directionOptions={dataOptions.directions}
          protocolOptions={dataOptions.protocols}
        />
      ),
      validateFields: [
        'name',
        'direction',
        'protocol',
        'cidr_block',
        'port',
      ],
    },
  ]

  const externalStepValidation = (stepNumber: number) => {
    const formValues: MutateNetworkRuleFormData = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (formValues.environment.servers.length === 0) {
          useFormMethods.setError('environment', {
            type: 'manual',
            message: 'A environment must have at least one server checked.',
          })
          useFormMethods.setError('servers', {
            type: 'manual',
            message: 'You need to select a server!',
          })
          return false
        }
        return true
      default:
        return true
    }
  }

  useEffect(() => {
    useFormMethods.setValue('name', data?.name)
    useFormMethods.setValue(
      'direction',
      dataOptions.directions.find(({ value }) => value === data?.direction)
    )
    useFormMethods.setValue(
      'protocol',
      dataOptions.protocols.find(
        ({ value }) => value.protocol === data?.protocol
      )
    )
    useFormMethods.setValue('cidr_block', data?.cidr_block)
    useFormMethods.setValue('port', data?.port)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    data?.cidr_block,
    data?.direction,
    data?.name,
    data?.port,
    data?.protocol,
  ])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<MutateNetworkRuleFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          disabledConfirm={openedEnvironment.data?.servers?.length === 0}
          submitting={isSubmitting}
          error={formError}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export { EditNetworkRulesForm }
export type { EditNetworkRuleProps as NetworkRulesFormProps }
