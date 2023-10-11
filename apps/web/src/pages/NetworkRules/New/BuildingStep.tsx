import React, { useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { OptionProps } from '../../../components/Forms'
import { Select, Text, Label } from '../../../components/Forms'
import { textDefinitions } from '../text-definitions'
import InputRoot, { Input } from 'src/components/Forms/Input'
import {
  FieldWrapper,
  MultipleFieldWrapper,
} from 'src/pages/Servers/New/styled'
import { textDefinitions as textDefinitionsCidrBlock } from 'src/utils/text-definitions'

type BuildingStepProps = {
  readOnly?: {
    name?: boolean
    direction?: boolean
    protocol?: boolean
    cidr_block?: boolean
    port?: boolean
  }
  protocolOptions: OptionProps<string>[]
  directionOptions: OptionProps<string>[]
}

const defaultReadOnly: BuildingStepProps['readOnly'] = {
  name: false,
  direction: false,
  protocol: false,
  cidr_block: false,
  port: false,
}
function BuildingStep({
  readOnly,
  protocolOptions,
  directionOptions,
}: BuildingStepProps) {
  const { setValue, register, control, formState } = useFormContext()
  const readOnlyWithDefaultValues = {
    ...defaultReadOnly,
    ...readOnly,
  }

  useEffect(() => {
    setValue('protocol', {
      label: 'TCP',
      value: 'tcp',
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

      <Label
        value={textDefinitions.name.label}
        help
        helpValue={textDefinitions.name.tooltip}
      />
      <InputRoot
        type="text"
        key="name"
        name="name"
        error={formState.errors?.name}
        inputref={register({ required: true })}
        placeholder={textDefinitions.name.placeholder}
        readOnly={readOnlyWithDefaultValues?.name}
      />

      <MultipleFieldWrapper>
        <FieldWrapper size={45}>
          <Label
            value={textDefinitions.direction.label}
            help
            helpValue={textDefinitions.direction.tooltip}
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={directionOptions}
                error={formState.errors?.direction}
                readOnly={readOnlyWithDefaultValues?.direction}
                {...controllerProps}
              />
            )}
            key="direction"
            name="direction"
            rules={{ required: true }}
            defaultValue={null}
          />
        </FieldWrapper>
        <FieldWrapper size={45}>
          <Label
            value={textDefinitions.protocol.label}
            help
            helpValue={textDefinitions.protocol.tooltip}
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={protocolOptions}
                error={formState.errors?.protocol}
                readOnly={readOnlyWithDefaultValues?.protocol}
                {...controllerProps}
              />
            )}
            key="protocol"
            name="protocol"
            rules={{ required: true }}
            defaultValue={null}
          />
        </FieldWrapper>
      </MultipleFieldWrapper>

      <MultipleFieldWrapper>
        <FieldWrapper size={45}>
          <Label
            value={textDefinitions.cidrBlock.label}
            help
            helpValue={textDefinitionsCidrBlock.cidrBlockTooltip}
          />
          <Input.CidrBlock
            type="text"
            key="cidr_block"
            name="cidr_block"
            placeholder="10.108.0.0/20"
            readOnly={readOnlyWithDefaultValues?.cidr_block}
            inputref={register()}
            minCidrSuffix={0}
            maxCidrSuffix={32}
            required
          />
        </FieldWrapper>
        <FieldWrapper size={45}>
          <Label
            value={textDefinitions.port.label}
            helpValue={textDefinitions.port.tooltip}
            help
          />
          <InputRoot
            type="number"
            key="port"
            name="port"
            error={formState.errors?.port}
            readOnly={readOnlyWithDefaultValues?.port}
            placeholder="8080"
            inputref={register({ required: true })}
          />
        </FieldWrapper>
      </MultipleFieldWrapper>
    </>
  )
}

export default BuildingStep
