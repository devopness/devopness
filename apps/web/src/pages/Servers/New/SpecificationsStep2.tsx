import React from 'react'

import AWSForm from './Forms/AWSForm'
import SelfHostedForm from './Forms/SelfHostedForm'
import DigitalOceanForm from './Forms/DigitalOceanForm'

import { SpecificationsStepProps, ProvidersAcronym } from './New.types'

const SpecificationsStep2 = ({ provider }: SpecificationsStepProps) => {
  if (provider === ProvidersAcronym.DIGITAL_OCEAN) {
    return <DigitalOceanForm />
  }

  if (provider === ProvidersAcronym.AWS) {
    return <AWSForm />
  }

  if (provider === ProvidersAcronym.SELF_HOSTED) {
    return <SelfHostedForm />
  }
  return <React.Fragment />
}

export default SpecificationsStep2
