import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormProvider,
  useFormContext
} from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import emptyServers from 'assets/images/servers_module.svg'

import { useNetwork } from '../../../redux/network'
import { useProjects } from '../../../app/redux/projects'

import { useFormError } from '../../../app/hooks/useFormError'

import { Container, Steppers } from '../../../components/Forms'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

import BuildingStep from './BuildingStep'

export type TNetworkRules = {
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
    label: number,
    value: any,
    servers: Array<number>
  };
}

const NetworkRulesForm = () => {
  const [submitting, setSubmitting] = useState(false)

  const { openedProject } = useProjects()

  const {
    addNetworkRule,
    resetNetworkRulesError,
    network,
  } = useNetwork()

  const useFormMethods = useForm<TNetworkRules>({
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

  const onSubmit = (data: TNetworkRules) => {
    const { name, protocol, ip_address_to, port_from, environment } = data

    const networkModelData: SdkModels.NetworkRuleCreate = {
      name: name,
      type: SdkModels.NetworkRuleType.Inbound,
      protocol: protocol?.value,
      ip_address_from: ip_address_to,
      ip_address_to: ip_address_to,
      port_from: port_from,
      port_to: port_from,
      environments: [{
        id: environment?.value,
        servers: environment?.servers
      }]
    }

    addNetworkRule(networkModelData)
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.data?.id}/network/`)
  }

  useFormError(network.error, useFormMethods.setError, resetNetworkRulesError)

  useEffect(() => {
    setSubmitting(false)

    if (network.success) {
      navigate(`/projects/${openedProject.data?.id}/network/`)
    }
  }, [network.error, network.success])

  const steppers = [
    {
      label: 'Building',
      component: <BuildingStep useFormContext={useFormContext} />,
      fieldsRequired: ['name', 'port_from', 'protocol']
    },
    {
      label: 'Environment',
      component: <EnvironmentStepUtils
        useFormContext={useFormContext}
        headerTitle='In which environment this Network Rules will be applied?'
        headerSubTitle='Select at least one server for the chosen environment'
        skeletonImage={emptyServers}
        disabledTable={submitting}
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
          onCancel={() => onCancel()}
          submitting={submitting}
          error={network.error}
          success={network.success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default NetworkRulesForm
