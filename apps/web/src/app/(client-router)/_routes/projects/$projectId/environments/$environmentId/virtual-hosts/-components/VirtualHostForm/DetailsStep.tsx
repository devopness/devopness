import React from 'react'
import { Input, FormText as Text } from '@devopness/ui-react'
import type { useStaticResource } from '@hooks/static'
import { Controller, useFormContext } from 'react-hook-form'
import type { NestedValue } from 'react-hook-form'
import { Label, Select } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useVirtualHost } from 'src/services/hooks/virtualHost'
import { isDefined } from 'src/utils/type-guards'

type DetailsStepFormData = {
  type: NestedValue<
    OptionProps<
      NonNullable<DetailsStepPageProps['virtualHostTypes']>[number]['name']
    >
  >
  name: string
}

type DetailsStepPageProps = {
  virtualHost: ReturnType<typeof useVirtualHost>['data']
  virtualHostTypes:
    | NonNullable<
        ReturnType<typeof useStaticResource<'virtual-host'>>['data']
      >['virtual_host_types']
    | undefined
}

function DetailsStep({ virtualHost, virtualHostTypes }: DetailsStepPageProps) {
  const { register, formState, control } = useFormContext<DetailsStepFormData>()

  const formValues = useFormValues<DetailsStepFormData>()

  const virtualHostTypeOptions = (virtualHostTypes?.map((virtualHostType) => ({
    label: virtualHostType.name_human_readable,
    value: virtualHostType.name,
  })) ?? []) satisfies OptionProps[]

  return (
    <>
      <Text
        title={`Provide ${formatResourceTypePluralToHumanReadable('virtual-hosts')} details`}
        subTitle={`
          A ${formatResourceTypePluralToHumanReadable('virtual-hosts').toLowerCase()} enables
          access to servers and applications through public accessible URLs,
          follow the prompts below to manage your ${formatResourceTypePluralToHumanReadable('virtual-hosts').toLowerCase()}
          and define its hostname
        `}
      />

      <Label
        key="type_label"
        value={`${formatResourceTypePluralToHumanReadable('virtual-hosts')} type`}
        helpValue={`
          A ${formatResourceTypePluralToHumanReadable('virtual-hosts')} can be: 'IP-based', which means
          it serves an application when accessed by IP address (e.g.: http://34.237.136.146); or
          'name-based', which means the virtual host serves an application when accessed by domain
          name (e.g.: https://subdomain.example.com).
        `}
      />
      <Controller
        control={control}
        key="type"
        name="type"
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={virtualHostTypeOptions}
            error={formState.errors?.type}
            readOnly={isDefined(virtualHost)}
            {...controllerProps}
          />
        )}
        rules={{
          required: true,
        }}
        defaultValue={
          isDefined(virtualHost)
            ? virtualHostTypeOptions.find(
                ({ value }) => virtualHost.type === value
              )
            : virtualHostTypeOptions.find(({ value }) => value === 'name-based')
        }
      />

      <Label
        key="hostname_label"
        value="Hostname"
        helpValue={`Provide the ${formValues.type?.value === 'ip-based' ? 'IP address' : 'name'} for the ${formatResourceTypePluralToHumanReadable('virtual-hosts').toLowerCase()}.`}
      />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder={
          formValues.type?.value === 'ip-based'
            ? '32.211.239.97'
            : 'www.my-awesome-application.com'
        }
        error={formState.errors?.name}
        ref={register({
          required: true,
        })}
        defaultValue={virtualHost?.name}
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
