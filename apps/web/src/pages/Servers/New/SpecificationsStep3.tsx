import React from 'react'

import ProviderServerOS from './Forms/ProviderServerOS'
import type { SpecificationsStepProps } from './New.types'
import { ProvidersAcronym } from './New.types'

const SpecificationsStep3 = ({ provider }: SpecificationsStepProps) => {
  const { SELF_HOSTED, DIGITAL_OCEAN, AWS, GCP } = ProvidersAcronym

  if (
    [
      SELF_HOSTED,
      DIGITAL_OCEAN,
      AWS,
      GCP,
    ].includes(provider)
  ) {
    return <ProviderServerOS providerName={provider} />
  }

  return <React.Fragment />
}

export default SpecificationsStep3
