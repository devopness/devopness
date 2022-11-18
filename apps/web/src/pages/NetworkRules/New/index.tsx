import React, { useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import BuildingStep from './BuildingStep'
import { Container } from 'src/components/Forms'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import useLocation from 'src/hooks/useLocation'
import { useEnvironments } from 'src/redux/environments'
import { useNetwork } from 'src/redux/network'
import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'

export interface NetworkRulesProps {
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
}

const NetworkRulesForm = ({ projectId }: NetworkRulesFormProps) => {
  const { navigate } = useLocation()

  const { openedEnvironment } = useEnvironments()

  const { network, addNetworkRule, resetNetworkData } = useNetwork()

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

  const onSubmit = (data: NetworkRulesProps) => {
    const networkModelData: SdkModels.NetworkRuleProjectCreate = {
      name: data.name,
      type: SdkModels.NetworkRuleType.Inbound,
      protocol: data.protocol.value,
      ip_address_from: data.ip_address_to,
      ip_address_to: data.ip_address_to,
      port_from: data.port_from,
      port_to: data.port_from,
      environments: [
        {
          id: data.environment.value,
          servers: data.environment.servers,
        },
      ],
    }

    addNetworkRule(Number(projectId), networkModelData)
  }

  const onCancel = () => {
    navigate('../')
  }

  useEffect(() => {
    if (network.success && network.actionId) {
      navigate(`/actions/${network.actionId}/`)
    }
    return function clearErrors() {
      resetNetworkData()
    }
  }, [network.success, network.actionId])

  const steppers: StepperDataProps<NetworkRulesProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: ['name', 'port_from', 'ip_address_to', 'protocol'],
    },
    {
      label: 'Servers',
      component: (
        <EnvironmentServerStepUtils
          moduleName="Network Rules"
          openedEnvironment={openedEnvironment.data}
        />
      ),
      validateFields: ['environment'],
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
