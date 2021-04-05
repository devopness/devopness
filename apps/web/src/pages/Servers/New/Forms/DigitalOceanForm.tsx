import React from 'react'
import { SdkModels } from '@devopness/sdk-js'

import { Text, Label } from 'src/components/Forms'
import { StepDetails } from '../SpecificationsStep'
import ProviderForm from './ProviderForm'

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

interface DigitalOceanFormProps {
  providerSettings?: SdkModels.Provider
}

const DigitalOceanForm = ({ providerSettings }: DigitalOceanFormProps) => {
  return (
    <>
      <Text
        title='Provisioning and setup a server'
        subTitle={`
          The credential is gonna be used to provision a server and, after that, make the setup to permit Devopness help you in your daily basis work.
        `}
      />
      <Label value='Cloud - Digital Ocean' />

      <ProviderForm providerSettings={providerSettings} />
    </>
  )
}

export default DigitalOceanForm
