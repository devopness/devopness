import React, { useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { Input, Select, Text, Label } from '../../../components/Forms'
import { useNetwork } from 'src/redux/network'

const BuildingStep = () => {
  const { setValue, register, control, formState } = useFormContext()
  const { openedNetworkRule } = useNetwork()

  const protocolOptions = [
    {
      label: 'TCP',
      value: 'tcp',
    },
    {
      label: 'UDP',
      value: 'udp',
    },
  ]

  const handleSetFormValues = (openedNetworkRule: SdkModels.NetworkRule) => {
    setValue('name', openedNetworkRule.name)
    setValue('port_from', openedNetworkRule.port_from)
    setValue('ip_address_to', openedNetworkRule.ip_address_to)
    setValue(
      'protocol',
      protocolOptions.find(
        (protocolOption) => protocolOption.value === openedNetworkRule.protocol
      )
    )
  }

  useEffect(() => {
    if (openedNetworkRule.data !== null) {
      handleSetFormValues(openedNetworkRule.data)
    }
  }, [
    openedNetworkRule.data,
  ])

  return (
    <>
      <Text
        title="Easily add new network rules to your firewall"
        subTitle={`
          When creating your network rules, you define which ports will open on
          servers, or if you want to restrict the opening of a port through a specific IP.
        `}
      />

      <Label value="Name" />
      <Input
        type="text"
        key="name"
        name="name"
        error={formState.errors?.name}
        inputref={register({ required: true })}
      />

      <Label value="Port" />
      <Input
        type="text"
        key="port_from"
        name="port_from"
        error={formState.errors?.port_from}
        inputref={register({ required: true })}
        readOnly
      />

      <Label
        value="IP (Optional)"
        help
        helpValue={`
          The IP address from which traffic to the specified port will be allowed.
          If blank, traffic will be allowed from any source
        `}
      />
      <Input
        type="text"
        key="ip_address_to"
        name="ip_address_to"
        inputref={register()}
      />

      <Label
        value="Protocol"
        help
        helpValue="The network protocol through which traffic will be allowed"
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={protocolOptions}
            error={formState.errors?.protocol}
            {...controllerProps}
          />
        )}
        key="protocol"
        name="protocol"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export default BuildingStep
