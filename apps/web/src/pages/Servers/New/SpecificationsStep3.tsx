import React from 'react'

import SelfHostedServerOS from './Forms/SelfHostedServerOS'
import ProviderServerOS from './Forms/ProviderServerOS'

import { SpecificationsStepProps, ProvidersAcronym } from './New.types'

const SpecificationsStep3 = ({ provider }: SpecificationsStepProps) => {
  const { DIGITAL_OCEAN, AWS, GCP } = ProvidersAcronym

  if (provider === DIGITAL_OCEAN || provider === AWS || provider === GCP) {
    return <ProviderServerOS providerName={provider} />
  }

  if (provider === ProvidersAcronym.SELF_HOSTED) {
    return <SelfHostedServerOS providerName={provider} />
  }

  return <React.Fragment />
}

export default SpecificationsStep3
