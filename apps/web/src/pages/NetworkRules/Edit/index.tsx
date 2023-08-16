import React from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'

import BuildingStep from './BuildingStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useEnvironments } from 'src/redux/environments'
import useNetworkRule from 'src/services/hooks/networkRule'

interface NetworkRulesProps {
  name: string
  type: string
  protocol: {
    label: string
    value: any
  }
  ip_address_from: string
  ip_address_to: string
  port_from: number
  port_to: number
  environment: {
    label: string
    value: number
    servers: Array<number>
  }
}

interface NetworkRulesFormProps {
  projectId: string
  environmentId: string
  networkRuleId: string
  navigate: NavigateFn
}

function NetworkRulesForm({ networkRuleId, navigate }: NetworkRulesFormProps) {
  const { openedEnvironment } = useEnvironments()
  const { update: updateNetworkRule, isSubmitting } = useNetworkRule()
  const returnToNetworkRule = () => navigate('../')

  const useFormMethods = useForm<NetworkRulesProps>({
    defaultValues: {
      name: undefined,
      type: undefined,
      protocol: undefined,
      ip_address_from: undefined,
      ip_address_to: undefined,
      port_from: undefined,
      port_to: undefined,
      environment: undefined,
    },
    mode: 'onBlur',
  })

  const onSubmit: SubmitHandler<NetworkRulesProps> = (data) => {
    const networkModelData: SdkModels.NetworkRuleUpdate = {
      id: Number(networkRuleId),
      name: data.name,
      type: SdkModels.NetworkRuleType.Inbound,
      protocol: data.protocol.value,
      ip_address_from: data.ip_address_to,
      ip_address_to: data.ip_address_to,
    }

    updateNetworkRule(Number(networkRuleId), networkModelData)
  }

  const onCancel = () => returnToNetworkRule()

  const steppers: StepperDataProps<NetworkRulesProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: [
        'name',
        'port_from',
        'ip_address_to',
        'protocol',
      ],
    },
  ]

  const externalStepValidation = (stepNumber: number) => {
    const formValues: NetworkRulesProps = useFormMethods.getValues()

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

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<NetworkRulesProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          disabledConfirm={openedEnvironment.data?.servers?.length === 0}
          submitting={isSubmitting}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export { NetworkRulesForm }
export type { NetworkRulesFormProps }
