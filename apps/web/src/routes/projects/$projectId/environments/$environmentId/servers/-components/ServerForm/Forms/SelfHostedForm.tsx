import { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Input, Label, FormText } from '@devopness/ui-react'
import { useParams } from '@tanstack/react-router'
import { useFormContext } from 'react-hook-form-v7'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'
import { validateIpAddress } from 'src/helpers/validateIpAddress'
import { useEnvironmentCredentialSettings } from 'src/services/hooks/credentials'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

import type { StepDetails } from '../index'
import type { ProvisionSettingsStepFormData } from './ProviderProvisionSettingsForm'

const selfHostedStepDetails = {
  label: 'Custom',
  validateFields: ['cloud_service', 'ip_address', 'ssh_port'],
} as const satisfies StepDetails

type SelfHostedStepFormData = {
  ip_address: string
  ssh_port: number
} & Pick<ProvisionSettingsStepFormData, 'cloud_service'>

const DEFAULT_SSH_PORT = 22

function SelfHostedForm() {
  const { formState, register, setValue } =
    useFormContext<SelfHostedStepFormData>()

  const { cloud_service: cloudService } =
    useFormValuesV7<SelfHostedStepFormData>()
  const { environmentId } = useParams({ strict: false })
  const { credentialCloudService } = useEnvironmentCredentialSettings({
    environmentId: int(environmentId),
    provider: SdkModels.StaticCloudProviderCode.SelfHosted,
    resourceType: 'server',
  })

  useEffect(() => {
    register('cloud_service')
  }, [register])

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
  }, [credentialCloudService, cloudService?.value])

  return (
    <>
      <FormText
        title="Connect via IP Address"
        subTitle={`
          To connect a custom (existing) server to Devopness, provide IP and
          SSH Port for remote access to your server.
        `}
      />

      <Label value="Public IP Address" />
      <Input
        type="text"
        error={formState.errors?.ip_address}
        {...register('ip_address', {
          required: true,
          validate: validateIpAddress,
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
        defaultValue={DEFAULT_SSH_PORT}
        error={formState.errors?.ssh_port}
        {...register('ssh_port', {
          required: true,
        })}
      />
    </>
  )
}

export { selfHostedStepDetails }
export type { SelfHostedStepFormData }
export default SelfHostedForm
