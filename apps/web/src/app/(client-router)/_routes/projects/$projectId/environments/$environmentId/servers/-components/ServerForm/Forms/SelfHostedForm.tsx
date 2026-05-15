import { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Input, Label } from '@devopness/ui-react'
import { useParams } from '@tanstack/react-router'
import { useFormContext } from 'react-hook-form'
import { Text } from 'src/components/Forms'
import { useFormValues } from 'src/hooks/useFormValues'
import { useEnvironmentCredentialSettings } from 'src/services/hooks/credentials'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

import type { StepDetails } from '../index'
import type { ProvisionSettingsStepFormData } from './ProviderProvisionSettingsForm'

const selfHostedStepDetails = {
  label: 'Custom',
  validateFields: [
    'cloud_service',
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
  const { environmentId } = useParams({ strict: false })
  const { credentialCloudService } = useEnvironmentCredentialSettings({
    environmentId: int(environmentId),
    provider: SdkModels.StaticCloudProviderCode.SelfHosted,
    resourceType: 'server',
  })

  useEffect(() => {
    register('cloud_service')
  }, [
    register,
  ])

  useEffect(() => {
    if (
      isDefined(credentialCloudService) &&
      credentialCloudService?.code !== cloudService?.value
    ) {
      setValue('cloud_service', {
        label: credentialCloudService.name,
        value: credentialCloudService.code,
      })
    }

    return () => {}
  }, [
    credentialCloudService,
    cloudService?.value,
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
        ref={register({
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
        ref={register({
          required: true,
        })}
      />
    </>
  )
}

export { selfHostedStepDetails }
export type { SelfHostedStepFormData }
export default SelfHostedForm
