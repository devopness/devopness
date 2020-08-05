import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormContext,
  useFormContext
} from 'react-hook-form'

import empty_servers from 'assets/images/servers_module.svg'

import { useNetwork } from 'app/redux/network'
import { useProjects } from 'app/redux/projects'

import { useFormError } from 'app/hooks/useFormError'

import { Container, Steppers } from '../../../components/Forms'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

import BuildingStep from './BuildingStep'

const Network = () => {
  const [submitting, setSubmitting] = useState(false)

  const { openedProject } = useProjects()

  const {
    addNetworkRule,
    resetNetworkRulesError,
    network,
  } = useNetwork()

  const { success, error } = network

  const useFormMethods = useForm({
    defaultValues: {
      name: null,
      type: null,
      protocol: null,
      ip_address_from: null,
      ip_address_to: null,
      port_from: null,
      port_to: null,
      environment: null,
    },
    mode: 'onBlur'
  })

  const externalStepValidation = (stepNumber) => {
    const { environment } = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (environment !== null && environment.servers.length === 0) {
          useFormMethods.setError('environment', 'empty', 'A environment must have at least one server checked.')
          useFormMethods.setError('servers', 'empty', 'You need to select a server!')
          return false
        }
        return true
      default:
        return true
    }
  }

  const onSubmit = (data) => {
    const { name, protocol, ip_address_to, port_from, environment } = data

    const networkModelData = {
      name: name,
      type: 'inbound',
      protocol: protocol?.value,
      ip_address_from: ip_address_to,
      ip_address_to: ip_address_to,
      port_from: port_from,
      port_to: port_from,
      environments: [{
        id: environment.value,
        servers: environment.servers
      }]
    }

    addNetworkRule(networkModelData)
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/network/`)
  }

  useFormError(error, useFormMethods.setError, resetNetworkRulesError)

  useEffect(() => {
    setSubmitting(false)

    if (success) {
      navigate(`/projects/${openedProject.id}/network/`)
    }
  }, [error, success])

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
        skeletonImage={empty_servers}
        disabledTable={submitting}
      />,
      fieldsRequired: ['environment']
    }
  ]

  return (
    <Container noTopMargin>
      <FormContext {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() => onCancel()}
          submitting={submitting}
          error={error}
          success={success}
          externalStepValidation={externalStepValidation}
        />
      </FormContext>
    </Container>
  )
}

export default Network
