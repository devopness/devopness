import React, { useEffect, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'

import type { NetworkRulesFormValues } from '../New'
import { protocolOptions, directionOptions } from '../New'
import BuildingStep from '../New/BuildingStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useEnvironments } from 'src/redux/environments'
import useNetworkRule from 'src/services/hooks/networkRule'
import int from 'src/utils/int'

interface NetworkRulesFormProps {
  projectId: string
  environmentId: string
  networkRuleId: string
  navigate: NavigateFn
}

function NetworkRulesForm({ networkRuleId, navigate }: NetworkRulesFormProps) {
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
  const returnToNetworkRule = () => navigate('../')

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
    const networkModelData: SdkModels.NetworkRuleUpdate = {
      id: Number(networkRuleId),
      name: data.name,
      direction: data.direction.value,
      protocol: data.protocol.value,
      cidr_block: data.cidr_block,
    }

    updateNetworkRule(
      Number(networkRuleId),
      networkModelData,
      undefined,
      (error) => setFormError(error)
    )
  }

  const onCancel = () => returnToNetworkRule()

  const steppers: StepperDataProps<NetworkRulesFormValues>[] = [
    {
      label: 'Building',
      component: (
        <BuildingStep
          readOnly={{ port: true }}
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

  useEffect(() => {
    useFormMethods.setValue('name', data?.name)
    useFormMethods.setValue(
      'direction',
      directionOptions.find(({ value }) => value === data?.direction)
    )
    useFormMethods.setValue(
      'protocol',
      protocolOptions.find(({ value }) => value === data?.protocol)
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
        <Steppers<NetworkRulesFormValues>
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

export { NetworkRulesForm }
export type { NetworkRulesFormProps }
