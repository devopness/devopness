import React, { useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { Input, Select, Text, Label } from '../../../components/Forms'

const BuildingStep = () => {
  const { setValue, register, control, formState, clearErrors, watch } =
    useFormContext()

  const watchFieldPortFrom = watch([
    'port_from',
  ])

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

  /**
   * [!] This side effect is temporary, the port_to field receives the value of
   * the port_from entry.
   * The errors of port_from and port_to are related, the purpose of this useEffect
   * is to clear the error of the port_to property, when the input named port_from
   * is updated with a new value.
   * */
  useEffect(
    function clearErrorPortTo() {
      if (formState.errors?.port_to) {
        clearErrors([
          'port_to',
        ])
      }
    },
    [
      watchFieldPortFrom,
    ]
  )

  useEffect(() => {
    setValue('protocol', {
      label: 'TCP',
      value: 'tcp',
    })
  }, [])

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
