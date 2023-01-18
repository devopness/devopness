import React from 'react'

import SelfHostedForm from './Forms/SelfHostedForm'

import { SpecificationsStepProps, ProvidersAcronym } from './New.types'
import ProviderForm from './Forms/ProviderForm'

const SpecificationsStep2 = ({ provider }: SpecificationsStepProps) => {
  if (provider === ProvidersAcronym.DIGITAL_OCEAN) {
    return <ProviderForm providerName="digitalocean" />
  }

  if (provider === ProvidersAcronym.AWS || provider === ProvidersAcronym.GCP) {
    return <ProviderForm providerName={provider} showDiskSizeInput />
  }

  if (provider === ProvidersAcronym.SELF_HOSTED) {
    return <SelfHostedForm />
  }
  return <React.Fragment />
}

export default SpecificationsStep2
