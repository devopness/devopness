import React from 'react'

import { Text } from 'src/components/Forms'
import ProviderForm from './ProviderForm'

import { StepDetails } from '../New.types'

export const digitalOceanStepDetails: StepDetails = {
  label: 'Cloud - DigitalOcean',
  validateFields: [
    'hostname',
    'validate_web_public_access',
    'cloud_service',
    'region',
    'os',
    'instance',
  ],
}

const DigitalOceanForm = () => (
  <>
    <Text
      title="Provisioning and setup a server"
      subTitle={`
        The credential is gonna be used to provision a server and, after that, make the setup to permit Devopness help you in your daily basis work.
      `}
    />

    <ProviderForm providerName="digitalocean" />
  </>
)

export default DigitalOceanForm
