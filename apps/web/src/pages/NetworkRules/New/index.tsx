import React, { useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormProvider,
  useFormContext
} from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { useNetwork } from '../../../redux/network'
import { useEnvironments } from '../../../redux/environments'

import { useFormError } from '../../../hooks/useFormError'

import { Container, Steppers } from '../../../components/Forms'
import EnvironmentServerStepUtils from '../../../utils/EnvironmentServerStepUtils'
import BuildingStep from './BuildingStep'

export interface NetworkRules {
  name: string;
  type: string;
  protocol: {
    label: string;
    value: any;
  };
  ip_address_from: string;
  ip_address_to: string;
  port_from: number;
  port_to: number;
  environment: {
    label: string,
    value: number,
    servers: Array<number>
  };
}

const NetworkRulesForm = () => {
  const { openedEnvironment } = useEnvironments()

  const {
    network,
    addNetworkRule,
    resetNetworkRulesError,
  } = useNetwork()

  const useFormMethods = useForm<NetworkRules>({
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
    mode: 'onBlur'
  })

  const externalStepValidation = (stepNumber: number) => {
    const formValues: Record<string, any> = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (formValues?.environment?.servers.length === 0) {
          useFormMethods.setError('environment', {
            type: 'manual',
            message: 'A environment must have at least one server checked.'
          })
          useFormMethods.setError('servers', {
            type: 'manual',
            message: 'You need to select a server!'
          })
          return false
        }
        return true
      default:
        return true
    }
  }

  const onSubmit = (data: NetworkRules) => {
    const networkModelData: SdkModels.NetworkRuleCreate = {
      name: data.name,
      type: SdkModels.NetworkRuleType.Inbound,
      protocol: data.protocol.value,
      ip_address_from: data.ip_address_to,
      ip_address_to: data.ip_address_to,
      port_from: data.port_from,
      port_to: data.port_from,
      environments: [{
        id: data.environment.value,
        servers: data.environment.servers
      }]
    }

    addNetworkRule(networkModelData)
  }

  const onCancel = () => {
    navigate(-1)
  }

  useFormError(network.error, useFormMethods.setError, resetNetworkRulesError)

  useEffect(() => {
    if (network.success && network.actionId) {
      navigate(`/actions/${network.actionId}/`)
    }
  }, [network.success, network.actionId])

  const steppers = [
    {
      label: 'Building',
      component: <BuildingStep useFormContext={useFormContext} />,
      fieldsRequired: ['name', 'port_from', 'protocol']
    },
    {
      label: 'Servers',
      component: <EnvironmentServerStepUtils
        moduleName='Network Rules'
        openedEnvironment={openedEnvironment.data}
      />,
      fieldsRequired: ['environment']
    }
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          disabledConfirm={openedEnvironment.data?.servers?.length === 0}
          submitting={network.loading}
          error={network.error}
          success={network.success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default NetworkRulesForm
