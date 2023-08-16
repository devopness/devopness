import React from 'react'

import ProviderForm from './Forms/ProviderForm'
import SelfHostedForm from './Forms/SelfHostedForm'
import type { SpecificationsStepProps} from './New.types';
import { ProvidersAcronym } from './New.types'

const SpecificationsStep2 = ({ provider }: SpecificationsStepProps) => {
  if (
    [
      ProvidersAcronym.AWS,
      ProvidersAcronym.GCP,
      ProvidersAcronym.DIGITAL_OCEAN,
    ].includes(provider)
  ) {
    return (
      <ProviderForm
        providerName={provider}
        showDiskSizeInput={[
          ProvidersAcronym.AWS,
          ProvidersAcronym.GCP,
        ].includes(provider)}
      />
    )
  }

  if (provider === ProvidersAcronym.SELF_HOSTED) {
    return <SelfHostedForm />
  }
  return <React.Fragment />
}

export default SpecificationsStep2
