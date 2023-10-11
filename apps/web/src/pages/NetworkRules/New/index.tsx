import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'

import BuildingStep from './BuildingStep'
import type { OptionProps } from 'src/components/Forms'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useEnvironments } from 'src/redux/environments'
import useNetworkRule from 'src/services/hooks/networkRule'

interface NetworkRulesFormValues {
  name: string
  direction: OptionProps<SdkModels.NetworkRuleDirection>
  protocol: OptionProps<SdkModels.NetworkRuleProtocol>
  cidr_block: string
  port: number
  environment: {
    label: string
    value: number
    servers: Array<number>
  }
}

interface NetworkRulesFormProps {
  environmentId: string
  navigate: NavigateFn
}

const protocolOptions: OptionProps<string>[] = [
  {
    label: 'Any',
    value: SdkModels.NetworkRuleProtocol.Any,
  },
  {
    label: 'TCP',
    value: SdkModels.NetworkRuleProtocol.Tcp,
  },
  {
    label: 'UDP',
    value: SdkModels.NetworkRuleProtocol.Udp,
  },
]
const directionOptions: OptionProps<string>[] = [
  {
    label: 'Inbound',
    value: SdkModels.NetworkRuleDirection.Inbound,
  },
  {
    label: 'Outbound',
    value: SdkModels.NetworkRuleDirection.Outbound,
  },
]

function NetworkRulesForm({ environmentId, navigate }: NetworkRulesFormProps) {
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { openedEnvironment } = useEnvironments()

  const { add: addNetworkRule, isSubmitting } = useNetworkRule()

  const returnToNetworkRules = () => navigate('../')

  const useFormMethods = useForm<NetworkRulesFormValues>({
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

  const onSubmit: SubmitHandler<NetworkRulesFormValues> = (data) => {
    const networkModelData: SdkModels.NetworkRuleEnvironmentCreate = {
      name: data.name,
      direction: data.direction.value,
      protocol: data.protocol.value,
      cidr_block: data.cidr_block,
      port: data.port,
    }

    addNetworkRule(
      Number(environmentId),
      networkModelData,
      undefined,
      (error) => setFormError(error)
    )
  }

  const onCancel = () => returnToNetworkRules()

  const steppers: StepperDataProps<NetworkRulesFormValues>[] = [
    {
      label: 'Building',
      component: (
        <BuildingStep
          directionOptions={directionOptions}
          protocolOptions={protocolOptions}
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
    const formValues: NetworkRulesFormValues = useFormMethods.getValues()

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
        <Steppers<NetworkRulesFormValues>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          disabledConfirm={openedEnvironment.data?.servers?.length === 0}
          submitting={isSubmitting}
          externalStepValidation={externalStepValidation}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { NetworkRulesForm, directionOptions, protocolOptions }
export type { NetworkRulesFormValues }
