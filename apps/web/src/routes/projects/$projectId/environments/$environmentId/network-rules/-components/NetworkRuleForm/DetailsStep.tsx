import { useEffect, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import {
  Input,
  Label,
  FormText as Text,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { useStaticNetworkRules } from '@hooks/static'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import { FieldWrapper, MultipleFieldWrapper } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { validateCidrBlock } from 'src/helpers/validateCidrBlock'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useNetworkRule } from 'src/services/hooks/networkRule'
import { textDefinitions as textDefinitionsCidrBlock } from 'src/utils/text-definitions'
import type { Unwrap } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

import { textDefinitions } from './text-definitions'

type StaticNetworkRuleOptions = NonNullable<
  ReturnType<typeof useStaticNetworkRules>['data']
>

type DetailsStepFormData = {
  name: string
  direction: NestedValue<
    OptionProps<Unwrap<StaticNetworkRuleOptions['directions'][number]['value']>>
  >
  protocol: NestedValue<
    OptionProps<
      Unwrap<
        Pick<StaticNetworkRuleOptions['protocols'][number], 'defaults'> & {
          protocol: StaticNetworkRuleOptions['protocols'][number]['value']
        }
      >
    >
  >
  cidr_block: string
  port: number
}

type DetailsStepProps = {
  networkRule: ReturnType<typeof useNetworkRule>['data']
}

function DetailsStep({ networkRule }: DetailsStepProps) {
  const { register, control, formState, setValue } =
    useFormContext<DetailsStepFormData>()
  const { protocol, direction } = useFormValues<DetailsStepFormData>()

  const { data: staticNetworkRules } = useStaticNetworkRules()
  const protocolOptions = useMemo(
    () =>
      staticNetworkRules?.protocols.map((protocol) => ({
        label: protocol.human_readable,
        value: {
          protocol: protocol.value,
          defaults: protocol.defaults,
        },
      })) ?? [],
    [staticNetworkRules]
  )
  const protocolDefaultValue = useMemo(
    () =>
      isDefined(networkRule)
        ? protocolOptions.find(
            ({ value }) => value.protocol === networkRule?.protocol
          )
        : null,
    [protocolOptions, networkRule]
  )
  useEffect(() => {
    if (isDefined(protocolDefaultValue) && !isDefined(protocol)) {
      setValue('protocol', protocolDefaultValue)
    }
  }, [protocolDefaultValue, protocol, setValue])

  const directionOptions = useMemo(
    () =>
      staticNetworkRules?.directions.map((direction) => ({
        label: direction.human_readable,
        value: direction.value,
      })) ?? [],
    [staticNetworkRules]
  )
  const directionDefaultValue = useMemo(
    () =>
      directionOptions.find(({ value }) => value === networkRule?.direction) ??
      directionOptions.find(
        ({ value }) => value === SdkModels.NetworkRuleDirection.Inbound
      ),
    [directionOptions, networkRule]
  )

  useEffect(() => {
    if (isDefined(directionDefaultValue) && !isDefined(direction)) {
      setValue('direction', directionDefaultValue)
    }
  }, [directionDefaultValue, direction, setValue])

  return (
    <>
      <Text
        title={`Add new ${label.networkRules} to your firewall`}
        subTitle={`
          When creating your ${label.networkRules}, you define which ports will open on
          ${label.servers}, or if you want to restrict the opening of a port through a specific IP.
        `}
      />

      <Label
        value={textDefinitions.name.label}
        helpValue={textDefinitions.name.tooltip}
      />
      <Input
        type="text"
        key="name"
        name="name"
        error={formState.errors?.name}
        ref={register({
          required: true,
        })}
        placeholder={textDefinitions.name.placeholder}
        defaultValue={networkRule?.name}
      />

      <MultipleFieldWrapper>
        <FieldWrapper size={45}>
          <Label
            value={textDefinitions.direction.label}
            helpValue={textDefinitions.direction.tooltip}
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputRef={ref}
                options={directionOptions}
                error={formState.errors?.direction}
                isLoading={isDefined(networkRule) && !isDefined(direction)}
                {...controllerProps}
              />
            )}
            key="direction"
            name="direction"
            defaultValue={null}
            rules={{
              required: true,
            }}
          />
        </FieldWrapper>
        <FieldWrapper size={45}>
          <Label
            value={textDefinitions.protocol.label}
            helpValue={textDefinitions.protocol.tooltip}
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputRef={ref}
                options={protocolOptions}
                error={formState.errors?.protocol}
                isLoading={isDefined(networkRule) && !isDefined(protocol)}
                {...controllerProps}
              />
            )}
            key="protocol"
            name="protocol"
            defaultValue={null}
            rules={{
              required: true,
            }}
          />
        </FieldWrapper>
      </MultipleFieldWrapper>

      <MultipleFieldWrapper>
        <FieldWrapper size={45}>
          <Label
            value={textDefinitions.cidrBlock.label}
            helpValue={textDefinitionsCidrBlock.cidrBlockTooltip}
          />
          <Input
            type="text"
            key="cidr_block"
            name="cidr_block"
            placeholder="10.108.0.0/20"
            error={formState.errors?.cidr_block}
            required
            defaultValue={networkRule?.cidr_block}
            ref={register({
              required: true,
              validate: (value) =>
                validateCidrBlock(value, {
                  minCidrSuffix: 0,
                  maxCidrSuffix: 32,
                }),
            })}
          />
        </FieldWrapper>
        <FieldWrapper size={45}>
          <Label
            value={textDefinitions.port.label}
            helpValue={textDefinitions.port.tooltip}
          />
          <Input
            type="number"
            key="port"
            name="port"
            error={formState.errors?.port}
            readOnly={isDefined(networkRule)}
            placeholder="8080"
            defaultValue={
              networkRule?.port ?? protocol?.value.defaults.port ?? undefined
            }
            ref={register({
              required: true,
            })}
          />
        </FieldWrapper>
      </MultipleFieldWrapper>
    </>
  )
}

export { DetailsStep }
export type { DetailsStepFormData }
