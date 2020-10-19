import React, { useEffect } from 'react'
import { Controller } from 'react-hook-form'

import {
  Input,
  Select,
  Text,
  Label
} from '../../../components/Forms'

interface BuildingStepProps {
  useFormContext: any;
}

const BuildingStep = (props: BuildingStepProps) => {
  const {
    setValue,
    register,
    control,
    errors,
  } = props.useFormContext()

  const protocolOptions = [
    {
      label: 'Any',
      value: 'any'
    },
    {
      label: 'TCP',
      value: 'tcp'
    },
    {
      label: 'UDP',
      value: 'udp'
    },
  ]

  useEffect(() => {
    setValue('protocol', {
      label: 'Any',
      value: 'any'
    })
  }, [])

  return (<>
    <Text
      title='Easily add new network rules to your firewall'
      subTitle={`
      By accessing your firewall network rules in one only panel, you make possible
      adding and removal in an easy way and has control of used servers in
      applying those rules, allowing them to migrate along
      with the environment you desire, by defining in each network rule
      which port you want to open and apply it to the
      servers of your choice or, if you like, restrict the
      opening of a port through a specific IP.
      `}
    />

    <Label value='Name' />
    <Input
      type='text'
      key='name'
      name='name'
      placeholder='Ex: Node'
      error={errors?.name}
      inputref={register({ required: true })}
    />

    <Label value='Port' />
    <Input
      type='text'
      key='port_from'
      name='port_from'
      placeholder='Ex: 8080'
      error={errors?.port_from}
      inputref={register({ required: true })}
    />

    <Label
      value='IP (Optional)'
      help
      helpValue={`
      If you want to block only one IP just input the ip here, but
      if you want to block all ip’s just leave it blank
      `}
    />
    <Input
      type='text'
      key='ip_address_to'
      name='ip_address_to'
      placeholder='Ex: 123.12.12.1'
    />

    <Label
      value='Protocol'
      help
      helpValue={`It’s possible to block only a kind of network protocol or both`}
    />
    <Controller
      key='protocol'
      name='protocol'
      as={<Select />}
      options={protocolOptions}
      defaultValue={null}
      error={errors?.protocol}
      rules={{ required: true }}
      control={control}
    />
  </>)
}

export default BuildingStep
