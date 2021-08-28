import React from 'react'

import { Text } from 'src/components/Forms'
import ProviderForm from './ProviderForm'

import { StepDetails } from '../New.types'

export const digitalOceanStepDetails: StepDetails = {
  label: 'DigitalOcean',
  validateFields: ['region', 'instance'],
}

const DigitalOceanForm = () => <ProviderForm providerName="digitalocean" />

export default DigitalOceanForm
