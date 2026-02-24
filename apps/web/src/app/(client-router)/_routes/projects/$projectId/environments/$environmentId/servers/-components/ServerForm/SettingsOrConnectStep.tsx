import React from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useFormValues } from 'src/hooks/useFormValues'

import type { CredentialStepFormData } from './CredentialStep'
import { ProviderProvisionSettingsForm as CloudProviderProvisionSettings } from './Forms/ProviderProvisionSettingsForm'
import SelfHostedForm from './Forms/SelfHostedForm'

function ProviderSettingsOrSelfHostedConnectStep() {
  const { credential_provider } = useFormValues<CredentialStepFormData>()

  if (
    credential_provider?.value === SdkModels.StaticCloudProviderCode.SelfHosted
  ) {
    return <SelfHostedForm />
  }

  return <CloudProviderProvisionSettings />
}

export { ProviderSettingsOrSelfHostedConnectStep }
