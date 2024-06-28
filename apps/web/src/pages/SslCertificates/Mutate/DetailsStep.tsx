import React, { useMemo, useState } from 'react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import type { OptionProps } from 'src/components/Forms'
import { Label, Select, Text } from 'src/components/Forms'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import { useFormValues } from 'src/hooks/useFormValues'
import useLocation from 'src/hooks/useLocation'
import { useVirtualHosts } from 'src/services/hooks/virtualHost'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type DetailsStepFormData = {
  virtualHost: NestedValue<OptionProps<number | 'redirect'>>
  issuer: NestedValue<OptionProps<SdkModels.SslCertificateIssuer>>
}

// TODO: refactor this workaround once API shares this data using /static endpoint
const SSL_CERTIFICATE_ISSUERS = [
  {
    label: `Let's Encrypt`,
    value: SdkModels.SslCertificateIssuer.LetsEncrypt,
  },
]

const ADD_NEW_VIRTUAL_HOST = {
  icon: 'add',
  label: `Create a new ${formatResourceTypePluralToHumanReadable('virtual-hosts').toLowerCase()}`,
  value: 'redirect',
  isCreateLink: true,
} as const satisfies OptionProps<'redirect'>

type DetailsStepProps = { environmentId?: string }

function DetailsStep({ environmentId }: DetailsStepProps) {
  const { location } = useLocation()
  const { formState, control, setValue } = useFormContext<DetailsStepFormData>()
  const virtualHostId = int(
    new URL(location.href).searchParams.get('virtual-host-id')
  )
  const [
    isVirtualHostReadOnly,
    setIsVirtualHostReadOnly,
  ] = useState(false)

  const { data, isLoading: isLoadingVirtualHosts } = useVirtualHosts({
    environmentId: int(environmentId),
    options: {
      onSuccess: ({ data }) => {
        const defaultVirtualHost = data.find(({ id }) => id === virtualHostId)

        if (!isDefined(defaultVirtualHost)) return

        setValue('virtualHost', {
          label: defaultVirtualHost.name,
          value: defaultVirtualHost.id,
        })
        setIsVirtualHostReadOnly(true)
      },
    },
  })

  const virtualHostOptions = useMemo(
    () => [
      ...data.map(({ id, name }) => ({ label: name, value: id })),
      ADD_NEW_VIRTUAL_HOST,
    ],
    [
      data,
    ]
  )

  const formValues = useFormValues<DetailsStepFormData>()

  if (formValues.virtualHost?.value === 'redirect') {
    return (
      <Redirect
        to={joinPaths([
          location.pathname as '/projects/:id/environments/:id/ssl-certificates/add',
          '../..',
          'virtual-hosts',
          'add',
        ])}
      />
    )
  }

  return (
    <>
      <Text
        title="Increase the security of your application with an SSL Certificate"
        subTitle={`
          Secure the communication between your users and the website ensuring that
          data including usernames, passwords, and credit card information is sent without
          the risk of interception.
        `}
      />

      <Label
        key="virtual_host_label"
        value={formatResourceTypePluralToHumanReadable('virtual-hosts')}
        helpValue={`
          A ${formatResourceTypePluralToHumanReadable('virtual-hosts').toLowerCase()} enables
          access to servers and applications through public accessible URLs.
        `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select<
            NonNullable<
              UnpackNestedValue<DetailsStepFormData['virtualHost']>
            >['value']
          >
            inputref={ref}
            options={virtualHostOptions}
            error={formState.errors?.virtualHost}
            isLoading={isLoadingVirtualHosts}
            {...controllerProps}
            readOnly={isVirtualHostReadOnly}
          />
        )}
        key="virtualHost"
        name="virtualHost"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label
        key="issuer_label"
        value="Certificate Authority"
        helpValue={`
          Let's Encrypt is a free, automated, and open certificate authority brought to you
          by the nonprofit Internet Security Research Group (ISRG). With this certificate you
          can have temporary SSL, but renewable, certificate in your domain without cost.
        `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={SSL_CERTIFICATE_ISSUERS}
            error={formState.errors?.issuer}
            readOnly
            {...controllerProps}
          />
        )}
        key="issuer"
        name="issuer"
        rules={{ required: true }}
        defaultValue={SSL_CERTIFICATE_ISSUERS[0]}
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
