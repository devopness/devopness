import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'

import type { BuildingStepFormData } from './BuildingStep'
import { BuildingStep } from './BuildingStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useEnvironments } from 'src/redux/environments'
import useNetworkRule from 'src/services/hooks/networkRule'
import { useStaticNetworkRules } from 'src/services/hooks/staticNetworkRules'

type MutateNetworkRuleFormData = BuildingStepFormData

interface CreateNetworkRuleProps {
  environmentId: string
}

const directionOptions = [
  {
    label: 'Inbound',
    value: SdkModels.NetworkRuleDirection.Inbound,
  },
  {
    label: 'Outbound',
    value: SdkModels.NetworkRuleDirection.Outbound,
  },
]

function CreateNetworkRulesForm() {
  const { environmentId } = useParams<CreateNetworkRuleProps>()
  const navigate = useNavigate()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { openedEnvironment } = useEnvironments()

  const { add: addNetworkRule, isSubmitting } = useNetworkRule()
  const { data: protocolData } = useStaticNetworkRules()
  const protocolOptions: MutateNetworkRuleFormData['protocol'][] =
    protocolData?.protocols.map((protocol) => ({
      value: {
        protocol: protocol.value,
        defaults: protocol.defaults,
      },
      label: protocol.human_readable,
    })) ?? []

  const returnToNetworkRules = () => navigate('../')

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

  const onSubmit: SubmitHandler<MutateNetworkRuleFormData> = (data) => {
    const networkModelData: SdkModels.NetworkRuleEnvironmentCreate = {
      name: data.name,
      direction: data.direction.value,
      protocol: data.protocol.value.protocol,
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

  const steppers: StepperDataProps<MutateNetworkRuleFormData>[] = [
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
          externalStepValidation={externalStepValidation}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { BuildingStep, CreateNetworkRulesForm, directionOptions }
export type { MutateNetworkRuleFormData }
