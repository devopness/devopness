import React, { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import { Label } from '@devopness/ui-react'
import { useParams } from '@reach/router'

import type { ProvisionSettingsStepFormData } from './ProviderProvisionSettingsForm'
import { Input, Text } from 'src/components/Forms'
import type { RouteParams } from 'src/constants/routes'
import { useFormValues } from 'src/hooks/useFormValues'
import type { StepDetails } from 'src/pages/Servers/New'
import { useCredentialSettings } from 'src/services/hooks/credentials'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

const selfHostedStepDetails = {
  label: 'Custom',
  validateFields: [
    'ip_address',
    'ssh_port',
  ],
} as const satisfies StepDetails

type SelfHostedStepFormData = {
  ip_address: string
  ssh_port: number
} & Pick<ProvisionSettingsStepFormData, 'cloud_service'>

const DEFAULT_SSH_PORT = 22

function SelfHostedForm() {
  const { formState, register, setValue } = useFormContext()

  const { cloud_service: cloudService } =
    useFormValues<SelfHostedStepFormData>()
  const { environmentId } = useParams<Pick<RouteParams, 'environmentId'>>()
  const { credentialCloudService } = useCredentialSettings({
    environmentId: int(environmentId),
    provider: SdkModels.StaticCloudProviderCode.SelfHosted,
    resourceType: 'server',
  })

  if (
    isDefined(credentialCloudService) &&
    credentialCloudService?.code !== cloudService?.value
  ) {
    setValue('cloud_service', {
      label: credentialCloudService.name,
      value: credentialCloudService.code,
    })
  }

  useEffect(() => {
    register('cloud_service')
  }, [
    register,
  ])

  return (
    <>
      <Text
        title="Connect via IP Address"
        subTitle={`
          To connect a custom (existing) server to Devopness, provide IP and
          SSH Port for remote access to your server.
        `}
      />

      <Label value="Public IP Address" />
      <Input
        type="text"
        name="ip_address"
        error={formState.errors?.ip_address}
        inputref={register({
          required: true,
        })}
      />

      <Label
        value="SSH Port"
        helpValue={`
          The network port used by the SSH service running on the server. Usually port 22.
        `}
      />
      <Input
        type="number"
        removeArrows
        name="ssh_port"
        defaultValue={DEFAULT_SSH_PORT}
        error={formState.errors?.ssh_port}
        inputref={register({
          required: true,
        })}
      />
    </>
  )
}

export type { SelfHostedStepFormData }
export { selfHostedStepDetails }
export default SelfHostedForm
