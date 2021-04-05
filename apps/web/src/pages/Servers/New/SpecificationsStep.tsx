import React, { useCallback, useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { useCloudProviders } from 'src/redux/cloud-providers'

import { DefaultSelectOptions } from './OriginStep'
import AWSForm, { awsStepDetails } from './Forms/AWSForm'
import SelfHostedForm, { selfHostedStepDetails } from './Forms/SelfHostedForm'
import DigitalOceanForm, {
  digitalOceanStepDetails,
} from './Forms/DigitalOceanForm'

export enum ProvidersAcronym {
  SELF_HOSTED = 'self-hosted',
  AWS = 'aws',
  DIGITAL_OCEAN = 'digitalocean',
}

export interface StepDetails {
  label: string
  validateFields: string[]
}

interface SpecificationsStepProps {
  onStepDetailsChange?: (stepDetails: StepDetails) => void
  providers: SdkModels.Provider[]
}

const SpecificationsStep = ({
  onStepDetailsChange,
  providers,
}: SpecificationsStepProps) => {
  const [selectedProvider, setSelectedProvider] = useState<ProvidersAcronym>(
    ProvidersAcronym.SELF_HOSTED
  )

  const { watch } = useFormContext()
  const { credentials } = useCloudProviders()

  const watchCredentialId = watch('credential_id')

  const getProviderSettings = (providerName: string) => {
    return providers.find((provider) => provider.value === providerName)
  }

  const handleCredentialIdSelected = useCallback(() => {
    if (onStepDetailsChange && watchCredentialId) {
      if (Object.keys(watchCredentialId).includes('value')) {
        if (watchCredentialId.value === DefaultSelectOptions.EXISTING_SERVER) {
          setSelectedProvider(ProvidersAcronym.SELF_HOSTED)
          onStepDetailsChange(selfHostedStepDetails)
        } else if (Array.isArray(credentials.data)) {
          const selectedCredential = credentials.data.find((credential) => {
            return String(credential.id) === watchCredentialId.value
          })

          if (selectedCredential && selectedCredential.provider) {
            switch (selectedCredential.provider.acronym) {
              case ProvidersAcronym.AWS:
                setSelectedProvider(ProvidersAcronym.AWS)
                onStepDetailsChange(awsStepDetails)
                break
              case ProvidersAcronym.DIGITAL_OCEAN:
                setSelectedProvider(ProvidersAcronym.DIGITAL_OCEAN)
                onStepDetailsChange(digitalOceanStepDetails)
                break
            }
          }
        }
      }
    }
  }, [watchCredentialId])

  useEffect(() => {
    handleCredentialIdSelected()
  }, [handleCredentialIdSelected, watchCredentialId])

  switch (selectedProvider) {
    case ProvidersAcronym.AWS:
      return (
        <AWSForm providerSettings={getProviderSettings(ProvidersAcronym.AWS)} />
      )
    case ProvidersAcronym.DIGITAL_OCEAN:
      return (
        <DigitalOceanForm
          providerSettings={getProviderSettings(ProvidersAcronym.DIGITAL_OCEAN)}
        />
      )
    default:
      return <SelfHostedForm />
  }
}

export default SpecificationsStep
