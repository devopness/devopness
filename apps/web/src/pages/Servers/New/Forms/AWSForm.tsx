import React, { useCallback, useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { Text, Label, Input } from 'src/components/Forms'
import { StepDetails } from '../SpecificationsStep'
import ProviderForm, { ProviderHandler } from './ProviderForm'

export const awsStepDetails: StepDetails = {
  label: 'Cloud - AWS',
  validateFields: [
    'hostname',
    'validate_web_public_access',
    'cloud_service',
    'region',
    'os',
    'instance',
    'storage_size',
  ],
}

interface AWSFormProps {
  providerSettings?: SdkModels.Provider
}

const AWSForm = ({ providerSettings }: AWSFormProps) => {
  const { errors, register, watch, setValue } = useFormContext()

  const watchCloudService = watch('cloud_service')
  const watchRegion = watch('region')
  const watchInstance = watch('instance')

  const providerHandler = ProviderHandler()

  const updateStorageValueWhenInstanceChange = useCallback(() => {
    const hasValueProperty = (verifyObject: Record<string, any>) => {
      return verifyObject && Object.keys(verifyObject).includes('value')
    }

    if (
      hasValueProperty(watchCloudService) &&
      hasValueProperty(watchRegion) &&
      hasValueProperty(watchInstance)
    ) {
      const region = providerHandler.findRegionByCloudServiceCode(
        watchCloudService.value,
        watchRegion.value
      )

      if (region && Object.keys(region).includes('available_instances')) {
        const instance = region.available_instances.find((instance) => {
          return instance.name === watchInstance.value
        })

        if (instance) {
          setValue('storage_size', instance.default_disk_size)
        }
      }
    }
  }, [watchCloudService, watchRegion, watchInstance])

  useEffect(() => {
    updateStorageValueWhenInstanceChange()
  }, [watchInstance, updateStorageValueWhenInstanceChange])

  return (
    <>
      <Text
        title="Provisioning and setup a server"
        subTitle={`
          The credential is gonna be used to provision a server and, after that, make the setup to permit Devopness help you in your daily basis work.
        `}
      />

      <ProviderForm providerSettings={providerSettings} />

      <Label
        value="Disk size EBS (GB)"
        help
        helpValue="Volume size must be at least 8 GB."
      />
      <Input
        type="number"
        name="storage_size"
        defaultValue="8"
        min="8"
        error={errors?.storage_size}
        inputref={register({ required: true })}
      />
    </>
  )
}

export default AWSForm
