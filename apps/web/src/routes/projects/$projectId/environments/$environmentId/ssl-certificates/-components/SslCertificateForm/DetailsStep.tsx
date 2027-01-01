import { useMemo, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import {
  Alert,
  Label,
  FormText,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import NavigationLink from 'src/components/NavigationLink'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useFormValues } from 'src/hooks/useFormValues'
import { useVirtualHosts } from 'src/services/hooks/virtualHost'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/routerRedirect'
import { isDefined } from 'src/utils/typeGuards'

type DetailsStepFormData = {
  virtualHost: OptionProps<number | 'redirect'>
  issuer: OptionProps<SdkModels.SslCertificateIssuer>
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
  label: `Create a new ${label.virtualHost}`,
  value: 'redirect',
  isCreateLink: true,
} as const satisfies OptionProps<'redirect'>

type DetailsStepProps = {
  projectId: number
  environmentId: number
}

function DetailsStep({ projectId, environmentId }: DetailsStepProps) {
  const { formState, control, setValue } = useFormContext<DetailsStepFormData>()
  const virtualHostId = int(
    new URL(window.location.href).searchParams.get('virtual-host-id')
  )
  const [isVirtualHostReadOnly, setIsVirtualHostReadOnly] = useState(false)

  const { data, isLoading: isLoadingVirtualHosts } = useVirtualHosts({
    environmentId,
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
      ...data.map(({ id, name }) => ({
        label: name,
        value: id,
      })),
      ADD_NEW_VIRTUAL_HOST,
    ],
    [data]
  )

  const formValues = useFormValues<DetailsStepFormData>()

  if (formValues.virtualHost?.value === 'redirect') {
    return (
      <Redirect
        to={`/projects/${projectId}/environments/${environmentId}/virtual-hosts/add`}
      />
    )
  }

  return (
    <>
      <FormText
        title="Increase the security of your application with an SSL Certificate"
        subTitle={`
          Secure the communication between your users and the website ensuring that
          data including usernames, passwords, and credit card information is sent without
          the risk of interception.
        `}
      />

      <Label
        key="virtual_host_label"
        value={label.virtualHost}
        helpValue={`
          A ${label.virtualHost} enables access to ${label.servers}
          and ${label.applications} through public accessible URLs.
        `}
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Select<DetailsStepFormData['virtualHost']['value']>
            options={virtualHostOptions}
            error={formState.errors?.virtualHost}
            isLoading={isLoadingVirtualHosts}
            {...field}
            isReadOnly={isVirtualHostReadOnly}
          />
        )}
        key="virtualHost"
        name="virtualHost"
        rules={{
          required: true,
        }}
      />

      <Alert
        type="warning"
        noPadding
        alertDescription={
          <span>
            Before deploying the certificate, your domain must point to the
            public IP addresses of the servers linked to the virtual host. See
            the{' '}
            <NavigationLink
              to={`${import.meta.env.VITE_DEVOPNESS_URL_DOCS}/virtual-hosts/add-virtual-host/`}
              isExternalUrl
              style={{
                display: 'inline',
                margin: '0px',
              }}
            >
              DNS setup guide
            </NavigationLink>
            .
          </span>
        }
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
        render={({ field }) => (
          <Select
            options={SSL_CERTIFICATE_ISSUERS}
            error={formState.errors?.issuer}
            isReadOnly
            {...field}
          />
        )}
        key="issuer"
        name="issuer"
        rules={{
          required: true,
        }}
        defaultValue={SSL_CERTIFICATE_ISSUERS[0]}
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
