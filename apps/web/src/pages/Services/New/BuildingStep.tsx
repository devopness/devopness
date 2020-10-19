import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller } from 'react-hook-form'

import { Label, Select, Text } from '../../../components/Forms'

import { useStaticData } from '../../../app/redux/static-data'

interface BuildingStepProps {
  useFormContext: any;
}

interface SelectOption {
  label?: string;
  value?: any;
}

interface ServiceType extends SdkModels.ServiceType {
  label?: string;
}

const BuildingStep = (props: BuildingStepProps) => {
  const [typeOptions, setTypeOptions] = useState<ServiceType[]>([])
  const [supportedVersions, setSupportedVersions] = useState<SelectOption[]>([])

  const {
    control,
    errors,
    watch,
    setValue
  } = props.useFormContext()

  const { fetchServiceOptions, staticData } = useStaticData()

  const handleSetServiceOptions = (): void => {
    if (staticData.services.types !== null) {
      const { types } = staticData.services

      const typeOptions: ServiceType[] = types
        .map((type: SdkModels.ServiceType) => ({
          label: type.human_readable,
          ...type,
        }))

      setTypeOptions(typeOptions)
    }
  }

  const handleSupportedVersions = (service: ServiceType): void => {
    setValue('version', null)

    const mountVersionOptions = (support: SdkModels.ServiceTypeSupportedVersions): SelectOption => ({
      label: support?.version,
      value: support?.version
    })

    const supportedVersions = service.supported_versions?.map(mountVersionOptions) || []

    setSupportedVersions(supportedVersions)
  }

  const watchFieldName: ServiceType = watch('name')

  useEffect(() => {
    if (watchFieldName) {
      handleSupportedVersions(watchFieldName)
    }
  }, [watchFieldName])

  useEffect(() => {
    handleSetServiceOptions()
  }, [staticData.services.types])

  useEffect(() => {
    fetchServiceOptions()
  }, [])

  return (
    <>
      <Text
        title='Manage essential background services for your solution'
        subTitle={`
          Applications often rely on background processes, such as web servers or databases,
          to deliver results. With devopness, you can easily manage these services in one place.          Applications often rely on background processes, such as web servers or databases, to deliver results. With devopness, you can easily manage these services in one place.
        `}
      />

      <Label value='Service' />
      <Controller
        key='service_name'
        as={<Select />}
        name='name'
        control={control}
        options={typeOptions}
        error={errors?.name}
        rules={{ required: true }}
      />

      <Label value='Version' />
      <Controller
        key='service_version'
        as={<Select />}
        defaultValue={null}
        name='version'
        control={control}
        options={supportedVersions}
        error={errors?.version}
        rules={{ required: true }}
      />
    </>
  )
}

export default BuildingStep
